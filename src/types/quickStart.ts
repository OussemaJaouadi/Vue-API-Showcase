export type BashTokenKind =
  | 'command'
  | 'operator'
  | 'option'
  | 'path'
  | 'url'
  | 'target'
  | 'number'
  | 'text'
  | 'space'

export interface BashToken {
  text: string
  kind: BashTokenKind
}

export interface BashCommandLine {
  tokens: BashToken[]
  comment: string
}

export type QuickStartMode = 'local' | 'docker'

export type QuickStartCopyStatus = 'idle' | 'copied' | 'error'

export interface QuickStartPreset {
  id: QuickStartMode
  label: string
  subtitle: string
  prerequisites: string
  note: string
  commands: string
}
