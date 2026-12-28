import type { SectionMaxWidth, SectionTone } from '../types/layout'

export const SECTION_TONE_CLASSES: Record<SectionTone, string> = {
  background: 'bg-background',
  muted: 'bg-muted',
  card: 'bg-card'
}

export const SECTION_MAX_WIDTH_CLASSES: Record<SectionMaxWidth, string> = {
  '5xl': 'max-w-5xl',
  '6xl': 'max-w-6xl'
}
