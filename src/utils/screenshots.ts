import type {
  ScreenshotAssetId,
  ScreenshotItem,
  ScreenshotVariant
} from '../types/screenshots'

export function resolveScreenshotAssetId(
  shot: ScreenshotItem,
  variant: ScreenshotVariant
): ScreenshotAssetId | null {
  if (shot.darkAssetId && shot.lightAssetId) {
    return variant === 'dark' ? shot.darkAssetId : shot.lightAssetId
  }
  return shot.assetId ?? null
}

export function stepCircularIndex(current: number, delta: number, total: number): number {
  if (total <= 0) return 0
  return (((current + delta) % total) + total) % total
}
