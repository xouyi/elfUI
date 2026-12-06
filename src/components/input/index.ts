import type { HTMLAttributes } from 'vue'

export { default as Input } from './Input.vue'

export interface InputProps {
  /** Initial value when the input is uncontrolled. */
  defaultValue?: string | number
  /** Current value, bound with `v-model`. */
  modelValue?: string | number
  /**
   * Frosted-glass surface: a translucent background with a backdrop blur, a soft edge and an inner top highlight, drawn
   * from the theme tokens `--elf-glass-*`. Use it over imagery or gradients and keep the text short. It falls back to the
   * opaque surface when `backdrop-filter` is unsupported, under `prefers-reduced-transparency: reduce` and in
   * forced-colors mode. The input renders `data-glass`.
   */
  glass?: boolean
  /** Marks the control as invalid: sets `aria-invalid="true"` and the destructive border and ring. Inside an `ElfField` the field's own invalid state applies too. */
  invalid?: boolean
  /** Extra classes, merged with the base classes through `cn()`. */
  class?: HTMLAttributes['class']
}
