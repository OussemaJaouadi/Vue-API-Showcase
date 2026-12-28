import { describe, expect, test } from 'bun:test'
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs'
import { join, relative } from 'node:path'

const ROOT = join(import.meta.dir, '..')
const SRC = join(ROOT, 'src')

function collectFiles(dir: string, extensions: readonly string[]): string[] {
  if (!existsSync(dir)) return []
  const results: string[] = []
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry)
    const stat = statSync(full)
    if (stat.isDirectory()) {
      results.push(...collectFiles(full, extensions))
    } else if (extensions.some((ext) => entry.endsWith(ext))) {
      results.push(full)
    }
  }
  return results.sort()
}

function extractCode(filePath: string): string {
  const raw = readFileSync(filePath, 'utf8')
  if (!filePath.endsWith('.vue')) return raw
  const matches = [...raw.matchAll(/<script\b[^>]*>([\s\S]*?)<\/script>/g)]
  return matches.map((m) => m[1] ?? '').join('\n')
}

function parseImportSpecifiers(code: string): Array<{ specifier: string; isTypeOnly: boolean }> {
  const results: Array<{ specifier: string; isTypeOnly: boolean }> = []
  const importRe = /^\s*import\s+(type\s+)?[\s\S]*?\sfrom\s+['"]([^'"]+)['"]/gm
  for (const match of code.matchAll(importRe)) {
    results.push({
      isTypeOnly: Boolean(match[1]),
      specifier: match[2] ?? ''
    })
  }
  return results
}

describe('module boundaries', () => {
  test('types purity: src/types/ contains only pure type/interface definitions and type-only imports', () => {
    const typeFiles = collectFiles(join(SRC, 'types'), ['.ts'])
    expect(typeFiles.length).toBeGreaterThan(0)

    const violations: string[] = []
    for (const file of typeFiles) {
      const rel = relative(ROOT, file)
      const code = readFileSync(file, 'utf8')

      if (/^\s*(export\s+)?(const|let|var|function|class|enum)\b/m.test(code)) {
        violations.push(`${rel}: contains runtime declaration`)
      }

      for (const imp of parseImportSpecifiers(code)) {
        if (!imp.isTypeOnly) {
          violations.push(`${rel}: non-type import "${imp.specifier}"`)
        }
        if (!imp.specifier.startsWith('./')) {
          violations.push(`${rel}: external or non-sibling import "${imp.specifier}"`)
        }
      }
    }

    expect(violations).toEqual([])
  })

  test('type containment: zero interface/type declarations or explicit any outside src/types/', () => {
    const nonTypeFiles = collectFiles(SRC, ['.ts', '.vue']).filter(
      (file) => !relative(SRC, file).startsWith('types/')
    )
    const violations: string[] = []

    for (const file of nonTypeFiles) {
      const rel = relative(ROOT, file)
      const code = extractCode(file)

      if (/^\s*(export\s+)?(interface|type)\s+[A-Z]/m.test(code)) {
        violations.push(`${rel}: declares interface/type outside src/types/`)
      }
      if (/:\s*any\b/.test(code)) {
        violations.push(`${rel}: uses explicit any type`)
      }
    }

    expect(violations).toEqual([])
  })

  test('constants purity: src/constants/ imports types only', () => {
    const constantFiles = collectFiles(join(SRC, 'constants'), ['.ts'])
    expect(constantFiles.length).toBeGreaterThan(0)

    const violations: string[] = []
    for (const file of constantFiles) {
      const rel = relative(ROOT, file)
      const code = readFileSync(file, 'utf8')

      for (const imp of parseImportSpecifiers(code)) {
        if (!imp.isTypeOnly || !imp.specifier.startsWith('../types/')) {
          violations.push(`${rel}: forbidden import "${imp.specifier}" (typeOnly=${imp.isTypeOnly})`)
        }
      }
    }

    expect(violations).toEqual([])
  })

  test('utils purity: src/utils/ has zero UI, DOM, Vue, or I/O dependencies', () => {
    const utilFiles = collectFiles(join(SRC, 'utils'), ['.ts'])
    expect(utilFiles.length).toBeGreaterThan(0)

    const violations: string[] = []
    for (const file of utilFiles) {
      const rel = relative(ROOT, file)
      const code = readFileSync(file, 'utf8')

      for (const imp of parseImportSpecifiers(code)) {
        const allowed =
          imp.specifier.startsWith('../types/') ||
          imp.specifier.startsWith('../constants/') ||
          imp.specifier.startsWith('./')
        if (!allowed) {
          violations.push(`${rel}: forbidden import "${imp.specifier}"`)
        }
      }

      if (/\b(window|document|localStorage|fetch|XMLHttpRequest)\b/.test(code)) {
        violations.push(`${rel}: references browser/I/O global`)
      }
    }

    expect(violations).toEqual([])
  })

  test('dead-shim guard: deleted legacy files, FallingPattern, and barrel shims stay absent', () => {
    const forbiddenPaths = [
      'src/lib',
      'src/lib/sectionRain.ts',
      'src/lib/theme.ts',
      'src/components/ui/FallingPattern.vue',
      'src/constants/fallingPattern.ts',
      'src/constants/sectionRain.ts',
      'src/utils/fallingPattern.ts',
      'src/utils/sectionRain.ts',
      'src/types/rain.ts',
      'src/types/index.ts',
      'src/constants/index.ts',
      'src/utils/index.ts'
    ]

    const existing = forbiddenPaths.filter((p) => existsSync(join(ROOT, p)))
    expect(existing).toEqual([])
  })

  test('size pressure: source files stay under 300 LOC', () => {
    const sourceFiles = collectFiles(SRC, ['.ts', '.vue'])
    const oversized = sourceFiles
      .map((file) => ({
        file: relative(ROOT, file),
        lines: readFileSync(file, 'utf8').split('\n').length
      }))
      .filter((entry) => entry.lines > 300)

    expect(oversized).toEqual([])
  })

  test('token discipline: zero raw oklch/rgb/rgba color literals outside src/style.css', () => {
    const sourceFiles = collectFiles(SRC, ['.ts', '.vue'])
    const leaks: string[] = []

    for (const file of sourceFiles) {
      const rel = relative(ROOT, file)
      const raw = readFileSync(file, 'utf8')
      if (/\b(?:oklch|rgba?)\s*\(/.test(raw)) {
        leaks.push(`${rel}: contains raw color literal (use CSS tokens in src/style.css)`)
      }
    }

    expect(leaks).toEqual([])
  })
})
