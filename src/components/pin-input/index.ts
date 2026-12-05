import type { PinInputInputProps, PrimitiveProps } from 'reka-ui'
import type { HTMLAttributes } from 'vue'

export { pinInputContextKey, usePinInputContext } from './context'
export type { PinInputContext } from './context'
export { default as PinInput } from './PinInput.vue'
export { default as PinInputGroup } from './PinInputGroup.vue'
export { default as PinInputSeparator } from './PinInputSeparator.vue'
export { default as PinInputSlot } from './PinInputSlot.vue'

export interface PinInputProps extends PrimitiveProps {
  /** Current value, one entry per slot, bound with `v-model`. Entries are numbers when `type` is `number`. */
  modelValue?: Array<string | number> | null
  /** Initial value when uncontrolled. */
  defaultValue?: Array<string | number>
  /** Number of slots rendered when no default slot is given. */
  length?: number
  /** `text` accepts any character (alphanumeric codes), `number` accepts digits only and shows the numeric keyboard on touch devices. */
  type?: 'text' | 'number'
  /** Show the entered characters as dots (`type="password"` on each slot). */
  mask?: boolean
  /** Let mobile devices suggest the one-time code from an SMS or the clipboard (`autocomplete="one-time-code"`). */
  otp?: boolean
  /** Character shown in empty slots. */
  placeholder?: string
  /** Reading direction. Inherits from `ElfConfigProvider`, otherwise left to right. */
  dir?: 'ltr' | 'rtl'
  /** Prevents interaction and dims the slots. */
  disabled?: boolean
  /** Marks every slot as invalid (`aria-invalid="true"` and the destructive border and ring). `aria-invalid` on the component does the same. */
  invalid?: boolean
  /** Id of the hidden form input. */
  id?: string
  /** Name of the hidden form input; its value is the joined code. */
  name?: string
  /** The code is required in a form. */
  required?: boolean
  /**
   * Frosted-glass surface for every slot: a translucent background with a backdrop blur, a soft edge and an inner top
   * highlight, drawn from the theme tokens `--elf-glass-*`. Use it over imagery or gradients. Each slot renders `data-glass`.
   */
  glass?: boolean
  /** Extra classes, merged with the base classes through `cn()`. */
  class?: HTMLAttributes['class']
}

export interface PinInputGroupProps extends PrimitiveProps {
  /** Extra classes, merged with the base classes through `cn()`. */
  class?: HTMLAttributes['class']
}

export interface PinInputSlotProps extends PinInputInputProps {
  /** Extra classes, merged with the base classes through `cn()`. */
  class?: HTMLAttributes['class']
}

export interface PinInputSeparatorProps extends PrimitiveProps {
  /** Extra classes, merged with the base classes through `cn()`. */
  class?: HTMLAttributes['class']
}
