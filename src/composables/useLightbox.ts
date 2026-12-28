import { computed, ref, watch } from 'vue'
import { isDark } from './useTheme'
import { SCREENSHOT_ITEMS } from '../constants/screenshots'
import type { ScreenshotItem, ScreenshotVariant } from '../types/screenshots'
import { SCREENSHOT_ASSETS, SCREENSHOT_THUMBS } from '../ui/screenshotAssets'
import { resolveScreenshotAssetId, stepCircularIndex } from '../utils/screenshots'

export const workbenchVariant = ref<ScreenshotVariant>(isDark.value ? 'dark' : 'light')

watch(isDark, (dark) => {
  workbenchVariant.value = dark ? 'dark' : 'light'
})

export const selectedScreenshotIndex = ref<number | null>(null)

export const selectedScreenshot = computed(() =>
  selectedScreenshotIndex.value !== null
    ? SCREENSHOT_ITEMS[selectedScreenshotIndex.value] ?? null
    : null
)

export const resolveScreenshotSrc = (shot: ScreenshotItem): string => {
  const assetId = resolveScreenshotAssetId(shot, workbenchVariant.value)
  return assetId ? SCREENSHOT_ASSETS[assetId] : ''
}

export const resolveScreenshotThumbSrc = (shot: ScreenshotItem): string => {
  const assetId = resolveScreenshotAssetId(shot, workbenchVariant.value)
  if (!assetId) return ''
  return SCREENSHOT_THUMBS[assetId] ?? SCREENSHOT_ASSETS[assetId]
}

export const resolveScreenshotSrcSet = (shot: ScreenshotItem): string | undefined => {
  const assetId = resolveScreenshotAssetId(shot, workbenchVariant.value)
  if (!assetId) return undefined
  const thumb = SCREENSHOT_THUMBS[assetId]
  if (!thumb) return undefined
  return `${thumb} 960w, ${SCREENSHOT_ASSETS[assetId]} 1920w`
}

export const selectedScreenshotSrc = computed(() =>
  selectedScreenshot.value ? resolveScreenshotSrc(selectedScreenshot.value) : ''
)

export const openScreenshotPreview = (shot: ScreenshotItem) => {
  const index = SCREENSHOT_ITEMS.findIndex((item) => item.id === shot.id)
  if (index >= 0) selectedScreenshotIndex.value = index
}

export const closeScreenshotPreview = () => {
  selectedScreenshotIndex.value = null
}

export const stepScreenshotPreview = (delta: number) => {
  if (selectedScreenshotIndex.value === null) return
  selectedScreenshotIndex.value = stepCircularIndex(
    selectedScreenshotIndex.value,
    delta,
    SCREENSHOT_ITEMS.length
  )
}
