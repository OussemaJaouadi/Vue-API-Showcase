import type { FeatureGroup } from '../types/features'

export const FEATURE_GROUPS: readonly FeatureGroup[] = [
  {
    title: 'Build requests',
    summary: 'Compose payloads, auth, and code snippets in one keyboard-driven surface before traffic crosses the network boundary.',
    icon: 'puzzle-piece',
    items: [
      {
        title: 'CodeMirror 6 Editor',
        description: 'Syntax-highlighted editor with Pretty/Raw toggle, Find, Wrap, and code folding across JSON, XML, HTML, YAML, and plain text.',
        icon: 'code'
      },
      {
        title: 'Flexible Request Bodies',
        description: 'Send Raw payloads alongside application/x-www-form-urlencoded pairs and multipart/form-data with file uploads.',
        icon: 'file-code'
      },
      {
        title: 'Inline Auth Tab',
        description: 'Configure Bearer, Basic, API Key, and OAuth2/OIDC auth profiles inline — with singleflight token sync and workspace inheritance.',
        icon: 'key'
      },
      {
        title: 'cURL, Codegen & Palette',
        description: 'Import cURL commands, export cURL, Fetch, Axios, Go, and Python snippets, and jump anywhere with the Cmd/Ctrl+K Command Palette.',
        icon: 'command'
      }
    ]
  },
  {
    title: 'Test & execute safely',
    summary: 'Route every call through the Go backend so egress is guarded, responses are asserted without eval, and secrets stay redacted.',
    icon: 'shield-check',
    featured: true,
    items: [
      {
        title: 'Guarded HTTP Proxy',
        description: 'Backend execution with post-DNS netguard SSRF egress protection, TLS verification, response sizing, and TTFB latency tracing.',
        icon: 'paper-plane-tilt'
      },
      {
        title: 'Declarative Rules & Assertions',
        description: 'Zero-eval status, latency, header, and JSONPath assertions plus response-to-environment variable captures in the Rules tab.',
        icon: 'check-circle'
      },
      {
        title: 'Collection Runner',
        description: 'Run collections sequentially with chained variable captures, pass/fail breakdown, and secret-safe JSON report export.',
        icon: 'play'
      },
      {
        title: 'WebSocket Relay & History',
        description: 'Bidirectional WebSocket relay with a realtime event timeline alongside secret-redacted execution history snapshots.',
        icon: 'webhooks-logo'
      }
    ]
  },
  {
    title: 'Organize teams',
    summary: 'Replace shared credential spreadsheets with isolated workspaces, encrypted secrets, and structured spec imports.',
    icon: 'users-four',
    items: [
      {
        title: 'Workspaces & RBAC',
        description: 'Isolated workspaces with admin, developer, and tester roles plus per-resource grants, execution matrix preview, and access gap detection.',
        icon: 'users-four'
      },
      {
        title: 'Encrypted Secrets & Interpolation',
        description: 'AES-256-GCM encrypted secrets at rest with strictly server-side {{var}} and {{secret:KEY}} interpolation and collection policies.',
        icon: 'brackets-curly'
      },
      {
        title: 'OpenAPI, Swagger & Postman',
        description: 'Preview and import native Workbench JSON, OpenAPI 3, Swagger 2, or Postman v2.1 specs — and export collections or workspaces.',
        icon: 'swap'
      },
      {
        title: 'Hardened Auth & Sessions',
        description: 'JWT access/refresh tokens, Argon2id with HMAC pepper, HttpOnly refresh cookies, and token-version revocation on logout.',
        icon: 'fingerprint'
      }
    ]
  }
]
