import { describe, expect, test } from 'bun:test'
import {
  QUICK_START_COMMANDS,
  QUICK_START_DOCKER_COMMANDS
} from '../src/constants/quickStart'
import { SCREENSHOT_ITEMS } from '../src/constants/screenshots'
import { classifyBashToken, tokenizeBashLine, tokenizeBashScript } from '../src/utils/bashTokenizer'
import { resolveScreenshotAssetId, stepCircularIndex } from '../src/utils/screenshots'

describe('pure utils', () => {
  test('bashTokenizer classifies commands, subshell parens, flags, paths, URLs, and comments', () => {
    expect(classifyBashToken('bun')).toBe('command')
    expect(classifyBashToken('docker')).toBe('command')
    expect(classifyBashToken('(')).toBe('operator')
    expect(classifyBashToken(')')).toBe('operator')
    expect(classifyBashToken('--frozen-lockfile')).toBe('option')
    expect(classifyBashToken('backend:dev')).toBe('target')
    expect(classifyBashToken('https://github.com/OussemaJaouadi/Vue-API.git')).toBe('url')

    const subshell = tokenizeBashLine('(cd frontend && bun install --frozen-lockfile)')
    expect(subshell.comment).toBe('')
    expect(subshell.tokens.filter((t) => t.kind === 'command').map((t) => t.text)).toEqual(['cd', 'bun'])
    expect(subshell.tokens.filter((t) => t.kind === 'operator').map((t) => t.text)).toEqual(['(', '&&', ')'])

    const lines = tokenizeBashScript(QUICK_START_COMMANDS)
    expect(lines.length).toBe(10)
    expect(lines[lines.length - 1]?.comment).toContain('Embedded Goose migrations')

    const dockerLines = tokenizeBashScript(QUICK_START_DOCKER_COMMANDS)
    expect(dockerLines.length).toBe(4)
    expect(dockerLines[2]?.tokens.length).toBe(0)
    expect(dockerLines[2]?.comment).toContain('ENCRYPTION_KEY')
  })

  test('screenshots utils resolve light/dark workbench variants and wrap circular indices', () => {
    const workbench = SCREENSHOT_ITEMS[0]!
    const rules = SCREENSHOT_ITEMS[1]!

    expect(resolveScreenshotAssetId(workbench, 'dark')).toBe('workbench-dark')
    expect(resolveScreenshotAssetId(workbench, 'light')).toBe('workbench-light')
    expect(resolveScreenshotAssetId(rules, 'dark')).toBe('rules-assertions')

    expect(stepCircularIndex(0, -1, 9)).toBe(8)
    expect(stepCircularIndex(8, 1, 9)).toBe(0)
    expect(stepCircularIndex(2, 1, 9)).toBe(3)
    expect(stepCircularIndex(0, 1, 0)).toBe(0)
  })
})
