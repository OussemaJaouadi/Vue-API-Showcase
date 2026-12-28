import accessPolicyImage from '../assets/screenshots/access-policy.webp'
import collectionRunnerImage from '../assets/screenshots/collection-runner.webp'
import collectionsBrowserImage from '../assets/screenshots/collections-browser.webp'
import commandPaletteImage from '../assets/screenshots/command-palette.webp'
import environmentsSecretsImage from '../assets/screenshots/environments-secrets.webp'
import rulesAssertionsImage from '../assets/screenshots/rules-assertions.webp'
import settingsImage from '../assets/screenshots/settings.webp'
import workbenchDarkImage from '../assets/screenshots/workbench-dark.webp'
import workbenchLightImage from '../assets/screenshots/workbench-light.webp'
import workspacesImage from '../assets/screenshots/workspaces.webp'

import accessPolicyThumb from '../assets/screenshots/thumbs/access-policy.webp'
import collectionRunnerThumb from '../assets/screenshots/thumbs/collection-runner.webp'
import collectionsBrowserThumb from '../assets/screenshots/thumbs/collections-browser.webp'
import commandPaletteThumb from '../assets/screenshots/thumbs/command-palette.webp'
import environmentsSecretsThumb from '../assets/screenshots/thumbs/environments-secrets.webp'
import rulesAssertionsThumb from '../assets/screenshots/thumbs/rules-assertions.webp'
import settingsThumb from '../assets/screenshots/thumbs/settings.webp'
import workspacesThumb from '../assets/screenshots/thumbs/workspaces.webp'

import type { ScreenshotAssetId } from '../types/screenshots'

export const SCREENSHOT_ASSETS: Record<ScreenshotAssetId, string> = {
  'workbench-dark': workbenchDarkImage,
  'workbench-light': workbenchLightImage,
  'rules-assertions': rulesAssertionsImage,
  'collection-runner': collectionRunnerImage,
  'command-palette': commandPaletteImage,
  'collections-browser': collectionsBrowserImage,
  'environments-secrets': environmentsSecretsImage,
  'access-policy': accessPolicyImage,
  workspaces: workspacesImage,
  settings: settingsImage
}

export const SCREENSHOT_THUMBS: Partial<Record<ScreenshotAssetId, string>> = {
  'rules-assertions': rulesAssertionsThumb,
  'collection-runner': collectionRunnerThumb,
  'command-palette': commandPaletteThumb,
  'collections-browser': collectionsBrowserThumb,
  'environments-secrets': environmentsSecretsThumb,
  'access-policy': accessPolicyThumb,
  workspaces: workspacesThumb,
  settings: settingsThumb
}
