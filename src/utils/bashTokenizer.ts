import { BASH_COMMAND_NAMES } from '../constants/quickStart'
import type { BashCommandLine, BashToken, BashTokenKind } from '../types/quickStart'

export function classifyBashToken(token: string): BashTokenKind {
  if (/^\s+$/.test(token)) return 'space'
  if (token === '&&' || token === '&' || token === '(' || token === ')') return 'operator'
  if (BASH_COMMAND_NAMES.has(token)) return 'command'
  if (token.startsWith('-')) return 'option'
  if (/^\d+$/.test(token)) return 'number'
  if (token.startsWith('http')) return 'url'
  if (token.includes(':')) return 'target'
  if (token.includes('/') || token.startsWith('.')) return 'path'
  return 'text'
}

export function tokenizeBashLine(line: string): BashCommandLine {
  const commentIndex = line.indexOf('#')
  const command = commentIndex >= 0 ? line.slice(0, commentIndex).trimEnd() : line
  const comment = commentIndex >= 0 ? line.slice(commentIndex) : ''

  const tokens: BashToken[] = command
    .split(/(\s+|&&|&|\(|\))/)
    .filter(Boolean)
    .map((token) => ({
      text: token,
      kind: classifyBashToken(token)
    }))

  return { tokens, comment }
}

export function tokenizeBashScript(script: string): BashCommandLine[] {
  return script.split('\n').map(tokenizeBashLine)
}
