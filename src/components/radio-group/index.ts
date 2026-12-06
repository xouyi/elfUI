import type { RadioGroupItemProps as RekaRadioGroupItemProps, RadioGroupRootProps } from 'reka-ui'
import type { HTMLAttributes } from 'vue'

export { default as RadioGroup } from './RadioGroup.vue'
export { default as RadioGroupItem } from './RadioGroupItem.vue'

export interface RadioGroupProps extends RadioGroupRootProps {
  /** Marks the group as invalid: sets `aria-invalid="true"` and the destructive border on every item. */
  invalid?: boolean
  /** Extra classes, merged with the base classes through `cn()`. */
  class?: HTMLAttributes['class']
}

export interface RadioGroupItemProps extends RekaRadioGroupItemProps {
  /** Extra classes, merged with the base classes through `cn()`. */
  class?: HTMLAttributes['class']
}
