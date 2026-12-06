import type { CheckboxRootProps } from 'reka-ui'
import type { HTMLAttributes } from 'vue'

export { default as Checkbox } from './Checkbox.vue'

export interface CheckboxProps extends CheckboxRootProps {
  /** Marks the checkbox as invalid: sets `aria-invalid="true"` and the destructive border and ring. */
  invalid?: boolean
  /** Extra classes, merged with the base classes through `cn()`. */
  class?: HTMLAttributes['class']
}
