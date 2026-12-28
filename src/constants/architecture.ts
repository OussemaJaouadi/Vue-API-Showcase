import type {
  ArchitectureDownstreamNode,
  ArchitectureFlowNode
} from '../types/architecture'

export const ARCHITECTURE_FLOW_NODES: readonly ArchitectureFlowNode[] = [
  {
    zone: 'Client',
    title: 'Browser UI',
    detail: 'Nuxt 4 · Pinia · Zod 4 runtime boundaries',
    icon: 'globe'
  },
  {
    zone: 'Runtime',
    title: 'Nitro BFF',
    detail: 'Frontend proxy boundary · strict module DAG',
    icon: 'terminal-window'
  },
  {
    zone: 'Backend',
    title: 'Go Backend Proxy',
    detail: 'RBAC · AES-256-GCM · server-side {{secret}} · netguard',
    icon: 'shield-check',
    primary: true
  }
]

export const ARCHITECTURE_DOWNSTREAM_NODES: readonly ArchitectureDownstreamNode[] = [
  {
    title: 'SQLite + Goose',
    detail: 'Embedded SQL migrations · encrypted secrets · redacted history',
    icon: 'database'
  },
  {
    title: 'SSE Broker',
    detail: 'Single-use tickets · realtime workspace & runner updates',
    icon: 'broadcast'
  },
  {
    title: 'Target APIs',
    detail: 'Post-DNS netguard egress · HTTP proxy · WS relay',
    icon: 'webhooks-logo'
  }
]
