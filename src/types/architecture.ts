import type { IconName } from './icons'

export interface ArchitectureFlowNode {
  zone: string
  title: string
  detail: string
  icon: IconName
  primary?: boolean
}

export interface ArchitectureDownstreamNode {
  title: string
  detail: string
  icon: IconName
}
