import type { HoverCardTriggerProps as RekaHoverCardTriggerProps, HoverCardRootProps, HoverCardContentProps as RekaHoverCardContentProps } from 'reka-ui'
import type { HTMLAttributes } from 'vue'

export { default as HoverCard } from './HoverCard.vue'
export { default as HoverCardContent } from './HoverCardContent.vue'
export { default as HoverCardTrigger } from './HoverCardTrigger.vue'

export interface HoverCardContentProps extends RekaHoverCardContentProps {
  /** Extra classes, merged with the base classes through `cn()`. */
  class?: HTMLAttributes['class']
  /**
   * Frosted-glass surface: a translucent background with a backdrop blur, a soft edge and an inner top highlight, drawn
   * from the theme tokens `--elf-glass-*`. It falls back to the opaque surface when `backdrop-filter` is unsupported,
   * under `prefers-reduced-transparency: reduce` and in forced-colors mode. The element renders `data-glass`.
   */
  glass?: boolean
}

export type HoverCardProps = HoverCardRootProps

export type HoverCardTriggerProps = RekaHoverCardTriggerProps
