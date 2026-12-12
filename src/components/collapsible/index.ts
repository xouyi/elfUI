import type { CollapsibleTriggerProps as RekaCollapsibleTriggerProps, CollapsibleContentProps as RekaCollapsibleContentProps, CollapsibleRootProps } from 'reka-ui'
import type { HTMLAttributes } from 'vue'

export { default as Collapsible } from './Collapsible.vue'
export { default as CollapsibleContent } from './CollapsibleContent.vue'
export { default as CollapsibleTrigger } from './CollapsibleTrigger.vue'

/** Height animation of the content, shared by the collapsible and the accordion. Stops under reduced motion (see styles.css). */
export const collapsibleContentClass = 'overflow-hidden data-[state=closed]:animate-[elf-collapsible-up_var(--elf-duration-base)_var(--elf-ease-in-out)] data-[state=open]:animate-[elf-collapsible-down_var(--elf-duration-base)_var(--elf-ease-in-out)]'

export type CollapsibleProps = CollapsibleRootProps

export interface CollapsibleContentProps extends RekaCollapsibleContentProps {
  /** Extra classes, merged with the base classes through `cn()`. */
  class?: HTMLAttributes['class']
}

export type CollapsibleTriggerProps = RekaCollapsibleTriggerProps
