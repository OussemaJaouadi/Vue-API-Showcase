import type { IconName } from './icons'

export type ScreenshotAssetId =
  | 'workbench-dark'
  | 'workbench-light'
  | 'rules-assertions'
  | 'collection-runner'
  | 'command-palette'
  | 'collections-browser'
  | 'environments-secrets'
  | 'access-policy'
  | 'workspaces'
  | 'settings'

export type ScreenshotVariant = 'dark' | 'light'

export interface ScreenshotItem {
  id: string
  title: string
  caption: string
  icon: IconName
  primary?: boolean
  assetId?: ScreenshotAssetId
  darkAssetId?: ScreenshotAssetId
  lightAssetId?: ScreenshotAssetId
}

export interface ScreenshotLightboxProps {
  screenshot: ScreenshotItem | null
  currentIndex: number
  totalCount: number
  imageSrc: string
  variant: ScreenshotVariant
}
