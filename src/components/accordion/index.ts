import type { AccordionTriggerProps as RekaAccordionTriggerProps, AccordionItemProps as RekaAccordionItemProps, AccordionContentProps as RekaAccordionContentProps, AccordionRootProps } from 'reka-ui'
import type { HTMLAttributes } from 'vue'

export { default as Accordion } from './Accordion.vue'
export { default as AccordionContent } from './AccordionContent.vue'
export { default as AccordionItem } from './AccordionItem.vue'
export { default as AccordionTrigger } from './AccordionTrigger.vue'

export interface AccordionProps extends AccordionRootProps {
  /**
   * Frosted-glass surface: a translucent background with a backdrop blur, a soft edge and an inner top highlight, drawn
   * from the theme tokens `--elf-glass-*`. Use it over imagery or gradients and keep the text short. It falls back to the
   * opaque surface when `backdrop-filter` is unsupported, under `prefers-reduced-transparency: reduce` and in
   * forced-colors mode. The accordion renders `data-glass`.
   */
  glass?: boolean
  /** Extra classes, merged with the base classes through `cn()`. */
  class?: HTMLAttributes['class']
}

export interface AccordionContentProps extends RekaAccordionContentProps {
  /** Extra classes for the inner wrapper, merged with the base classes through `cn()`. */
  class?: HTMLAttributes['class']
}

export interface AccordionItemProps extends RekaAccordionItemProps {
  /** Extra classes, merged with the base classes through `cn()`. */
  class?: HTMLAttributes['class']
}

export interface AccordionTriggerProps extends RekaAccordionTriggerProps {
  /** Extra classes, merged with the base classes through `cn()`. */
  class?: HTMLAttributes['class']
}
