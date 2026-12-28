export interface NavLink {
  label: string
  href: string
}

export type SectionTone = 'background' | 'muted' | 'card'

export type SectionMaxWidth = '5xl' | '6xl'

export type SectionHeaderMode = 'split' | 'stack'

export interface SectionHeaderProps {
  kicker: string
  title: string
  body?: string
  mode?: SectionHeaderMode
}

export interface SectionShellProps {
  id?: string
  tone?: SectionTone
  maxWidth?: SectionMaxWidth
}
