import type { IconName } from './icons'

export interface FeatureItem {
  title: string
  description: string
  icon: IconName
}

export interface FeatureGroup {
  title: string
  summary: string
  icon: IconName
  featured?: boolean
  items: readonly FeatureItem[]
}
