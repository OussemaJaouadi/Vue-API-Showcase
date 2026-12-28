import type { ScreenshotItem } from '../types/screenshots'

export const SCREENSHOT_ITEMS: readonly ScreenshotItem[] = [
  {
    id: 'workbench',
    title: 'Request Workbench',
    caption: 'Multi-tab HTTP & WebSocket workbench with CodeMirror 6, inline Auth, live response metrics, and synced Light/Dark themes.',
    icon: 'wrench',
    primary: true,
    darkAssetId: 'workbench-dark',
    lightAssetId: 'workbench-light'
  },
  {
    id: 'rules-assertions',
    title: 'Declarative Rules & Assertions',
    caption: 'Zero-eval status, latency, header, and JSONPath assertions plus response-to-environment variable captures.',
    icon: 'check-circle',
    assetId: 'rules-assertions'
  },
  {
    id: 'collection-runner',
    title: 'Collection Runner',
    caption: 'Sequential execution, chained captures, pass/fail breakdown, and secret-safe JSON report export.',
    icon: 'play',
    assetId: 'collection-runner'
  },
  {
    id: 'command-palette',
    title: 'Command Palette',
    caption: 'Ctrl/Cmd+K fuzzy search across requests, environments, and runner actions.',
    icon: 'command',
    assetId: 'command-palette'
  },
  {
    id: 'collections-browser',
    title: 'Collections & Policies',
    caption: 'Collection tree, OpenAPI/Postman/cURL import, and environment binding policies.',
    icon: 'tree-structure',
    assetId: 'collections-browser'
  },
  {
    id: 'environments-secrets',
    title: 'Environments & Secrets',
    caption: 'Scoped variables with AES-256-GCM encrypted secrets resolved strictly server-side.',
    icon: 'brackets-curly',
    assetId: 'environments-secrets'
  },
  {
    id: 'access-policy',
    title: 'Access Policy & Grant Matrix',
    caption: 'Workspace roles, per-resource grants, execution matrix, and access gap detection.',
    icon: 'lock-key',
    assetId: 'access-policy'
  },
  {
    id: 'workspaces',
    title: 'Workspace Management',
    caption: 'Isolated workspaces, membership overview, and scoped teardown.',
    icon: 'users-four',
    assetId: 'workspaces'
  },
  {
    id: 'settings',
    title: 'Appearance & Workbench Preferences',
    caption: 'Light/Dark/System themes, response placement, and sizing defaults.',
    icon: 'paint-brush',
    assetId: 'settings'
  }
]
