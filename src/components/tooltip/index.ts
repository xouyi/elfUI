import type { TooltipTriggerProps as RekaTooltipTriggerProps, TooltipProviderProps as RekaTooltipProviderProps, TooltipRootProps, TooltipContentProps as RekaTooltipContentProps } from 'reka-ui'
import type { HTMLAttributes } from 'vue'

export { tooltipProviderKey } from './context'
export { default as Tooltip } from './Tooltip.vue'
export { default as TooltipContent } from './TooltipContent.vue'
export { default as TooltipProvider } from './TooltipProvider.vue'
export { default as TooltipTrigger } from './TooltipTrigger.vue'

export interface TooltipContentProps extends RekaTooltipContentProps {
  /** Extra classes, merged with the base classes through `cn()`. */
  class?: HTMLAttributes['class']
  /**
   * Frosted-glass surface: a translucent background with a backdrop blur, a soft edge and an inner top highlight, drawn
   * from the theme tokens `--elf-glass-*`. It falls back to the opaque surface when `backdrop-filter` is unsupported,
   * under `prefers-reduced-transparency: reduce` and in forced-colors mode. The element renders `data-glass`.
   */
  glass?: boolean
}

export type TooltipProps = TooltipRootProps

export type TooltipProviderProps = RekaTooltipProviderProps

export type TooltipTriggerProps = RekaTooltipTriggerProps
