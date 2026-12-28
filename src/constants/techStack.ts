import type { TechStackItem } from '../types/techStack'

export const TECH_STACK_ITEMS: readonly TechStackItem[] = [
  { layer: 'Frontend', technology: 'Nuxt 4, Vue 3, Pinia, Zod 4, Tailwind CSS 4', icon: 'stack' },
  { layer: 'UI & Editor', technology: 'CodeMirror 6, shadcn-vue, Reka UI, Phosphor Icons', icon: 'code' },
  { layer: 'Backend', technology: 'Go 1.25, Echo v4', icon: 'cpu' },
  { layer: 'Database', technology: 'SQLite, GORM, embedded Goose migrations', icon: 'database' },
  { layer: 'Security', technology: 'AES-256-GCM, netguard, Argon2id + pepper', icon: 'shield-check' },
  { layer: 'Realtime', technology: 'SSE broker, gorilla/websocket', icon: 'broadcast' },
  { layer: 'Runtime', technology: 'Bun, Nitro BFF server', icon: 'brackets-curly' },
  { layer: 'Testing', technology: 'Vitest, Go architecture fitness tests', icon: 'test-tube' }
]
