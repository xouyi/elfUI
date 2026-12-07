import type { NumberFieldDecrementProps as RekaDecrementProps, NumberFieldIncrementProps as RekaIncrementProps, NumberFieldInputProps as RekaInputProps, NumberFieldRootProps } from 'reka-ui'
import type { HTMLAttributes } from 'vue'

export { default as NumberField } from './NumberField.vue'
export { default as NumberFieldDecrement } from './NumberFieldDecrement.vue'
export { default as NumberFieldIncrement } from './NumberFieldIncrement.vue'
export { default as NumberFieldInput } from './NumberFieldInput.vue'

/** The field surface: one border, one focus ring and one invalid state around the buttons and the input. */
export const numberFieldClass = 'group/number-field flex h-9 w-full min-w-0 items-stretch overflow-hidden rounded-md border border-field bg-field-bg text-base text-foreground transition-[color,box-shadow] md:text-sm has-[input:focus-visible]:border-ring has-[input:focus-visible]:ring-3 has-[input:focus-visible]:ring-ring/50 has-[input[aria-invalid=true]]:border-destructive has-[input[aria-invalid=true]]:ring-destructive/30 data-[disabled]:cursor-not-allowed data-[disabled]:opacity-50'

/**
 * Classes each non-default `variant` of `ElfNumberField` adds on top of `numberFieldClass` (merged through tailwind-merge,
 * so the default field keeps exactly the classes it always had). `underline` draws only a bottom rule on a transparent
 * background and turns it `ring` and 2px thick while the input has keyboard focus; `soft` is a borderless muted fill.
 */
export const numberFieldVariantClasses = {
  default: '',
  underline: 'rounded-none border-x-0 border-t-0 bg-transparent has-[input:focus-visible]:ring-0 has-[input:focus-visible]:shadow-[inset_0_-1px_0_var(--color-ring)] has-[input[aria-invalid=true]]:has-[input:focus-visible]:shadow-[inset_0_-1px_0_var(--color-destructive)] forced-colors:has-[input:focus-visible]:border-b-2',
  soft: 'border-transparent bg-muted',
} as const

/** Surface style of `ElfNumberField`. */
export type NumberFieldVariant = keyof typeof numberFieldVariantClasses

export interface NumberFieldProps extends NumberFieldRootProps {
  /**
   * Surface style. `default` is the bordered field. `underline` is a quiet field: only a bottom rule and no background or
   * radius; while the input has keyboard focus the rule turns the `ring` colour and doubles to 2px. `soft` is a borderless
   * muted fill. A non-default variant renders `data-variant`.
   */
  variant?: NumberFieldVariant
  /** Marks the control as invalid: sets `aria-invalid="true"` and the destructive border and ring. Inside an `ElfField` the field's own invalid state applies too. */
  invalid?: boolean
  /**
   * Frosted-glass surface: a translucent background with a backdrop blur, a soft edge and an inner top highlight, drawn
   * from the theme tokens `--elf-glass-*`. Use it over imagery or gradients. It falls back to the opaque surface when
   * `backdrop-filter` is unsupported, under `prefers-reduced-transparency: reduce` and in forced-colors mode.
   * The field renders `data-glass`. It replaces the `soft` fill and does not apply to `underline`, which has no surface.
   */
  glass?: boolean
  /** Show the increase and decrease buttons (the keyboard and the mouse wheel still work). Only applies to the automatic layout. */
  showButtons?: boolean
  /** Accessible name of the increase button. Defaults to the locale text `increment`. */
  incrementLabel?: string
  /** Accessible name of the decrease button. Defaults to the locale text `decrement`. */
  decrementLabel?: string
  /** Extra classes, merged with the base classes through `cn()`. */
  class?: HTMLAttributes['class']
}

export interface NumberFieldInputProps extends RekaInputProps {
  /** Extra classes, merged with the base classes through `cn()`. */
  class?: HTMLAttributes['class']
}

export interface NumberFieldIncrementProps extends RekaIncrementProps {
  /** Accessible name of the button. Defaults to the locale text `increment`. */
  label?: string
  /** Extra classes, merged with the base classes through `cn()`. */
  class?: HTMLAttributes['class']
}

export interface NumberFieldDecrementProps extends RekaDecrementProps {
  /** Accessible name of the button. Defaults to the locale text `decrement`. */
  label?: string
  /** Extra classes, merged with the base classes through `cn()`. */
  class?: HTMLAttributes['class']
}
