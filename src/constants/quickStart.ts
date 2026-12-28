import type {
  BashTokenKind,
  QuickStartMode,
  QuickStartPreset
} from '../types/quickStart'

export const QUICK_START_COMMANDS = `git clone https://github.com/OussemaJaouadi/Vue-API.git && cd Vue-API
(cd frontend && bun install --frozen-lockfile)
cp .env.example .env
cp backend/.env.example backend/.env
cp frontend/.env.example frontend/.env
openssl rand -hex 32  # → JWT_ACCESS_SECRET
openssl rand -hex 32  # → JWT_REFRESH_SECRET
openssl rand -hex 32  # → PASSWORD_PEPPER
openssl rand -hex 32  # → ENCRYPTION_KEY
task backend:dev & task frontend:dev  # Embedded Goose migrations run automatically`

export const QUICK_START_DOCKER_COMMANDS = `git clone https://github.com/OussemaJaouadi/Vue-API.git && cd Vue-API
cp .env.example .env
# Generate 32-byte hex keys for JWT_*, PASSWORD_PEPPER, and ENCRYPTION_KEY in .env
docker compose up --build  # Nuxt :3000 + Go API :8080 (auto-migrates SQLite)`

export const QUICK_START_PRESETS: Record<QuickStartMode, QuickStartPreset> = {
  local: {
    id: 'local',
    label: 'Local Dev',
    subtitle: 'local setup',
    prerequisites: 'Go 1.25+ · Bun 1.2+ · Task · Air',
    note: 'Paste the 4 generated hex secrets into .env and backend/.env before starting the dev servers.',
    commands: QUICK_START_COMMANDS
  },
  docker: {
    id: 'docker',
    label: 'Docker',
    subtitle: 'container stack',
    prerequisites: 'Docker · Docker Compose',
    note: 'Builds both backend and frontend images and runs embedded Goose SQLite migrations automatically on boot.',
    commands: QUICK_START_DOCKER_COMMANDS
  }
}

export const QUICK_START_MODES: readonly QuickStartMode[] = ['local', 'docker']

export const BASH_COMMAND_NAMES: ReadonlySet<string> = new Set([
  'git',
  'cd',
  'bun',
  'cp',
  'openssl',
  'task',
  'docker'
])

export const BASH_TOKEN_CLASSES: Record<BashTokenKind, string> = {
  command: 'text-[var(--syntax-command)] font-bold',
  operator: 'text-[var(--syntax-operator)] font-semibold',
  option: 'text-[var(--syntax-option)]',
  path: 'text-[var(--syntax-path)]',
  url: 'text-[var(--syntax-url)] underline decoration-current/30 underline-offset-2',
  target: 'text-[var(--syntax-target)]',
  number: 'text-[var(--syntax-number)]',
  text: 'text-foreground',
  space: ''
}
