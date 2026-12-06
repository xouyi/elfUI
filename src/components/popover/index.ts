import type { PopoverTriggerProps as RekaPopoverTriggerProps, PopoverCloseProps as RekaPopoverCloseProps, PopoverAnchorProps as RekaPopoverAnchorProps, PopoverRootProps, PopoverContentProps as RekaPopoverContentProps } from 'reka-ui'
import type { HTMLAttributes } from 'vue'

export { popoverPanelClass } from './styles'
export { default as Popover } from './Popover.vue'
export { default as PopoverAnchor } from './PopoverAnchor.vue'
export { default as PopoverClose } from './PopoverClose.vue'
export { default as PopoverContent } from './PopoverContent.vue'
export { default as PopoverTrigger } from './PopoverTrigger.vue'

export interface PopoverContentProps extends RekaPopoverContentProps {
  /** Extra classes, merged with the base classes through `cn()`. */
  class?: HTMLAttributes['class']
  /**
   * Frosted-glass surface: a translucent background with a backdrop blur, a soft edge and an inner top highlight, drawn
   * from the theme tokens `--elf-glass-*`. It falls back to the opaque surface when `backdrop-filter` is unsupported,
   * under `prefers-reduced-transparency: reduce` and in forced-colors mode. The element renders `data-glass`.
   */
  glass?: boolean
}

export type PopoverProps = PopoverRootProps

export type PopoverAnchorProps = RekaPopoverAnchorProps

export type PopoverCloseProps = RekaPopoverCloseProps

export type PopoverTriggerProps = RekaPopoverTriggerProps
