import type { VariantProps } from 'class-variance-authority'
import type { HTMLAttributes } from 'vue'
import { cva } from 'class-variance-authority'

export { default as NativeSelect } from './NativeSelect.vue'
export { default as NativeSelectOptGroup } from './NativeSelectOptGroup.vue'
export { default as NativeSelectOption } from './NativeSelectOption.vue'

/** The same surface, sizes and quiet variants as `ElfSelectTrigger`, with room for the chevron. */
export const nativeSelectVariants = cva(
  'w-full min-w-0 appearance-none rounded-md border border-field bg-field-bg ps-3 pe-9 text-base text-foreground transition-[color,box-shadow] outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-destructive/30 md:text-sm',
  {
    variants: {
      size: {
        default: 'h-9',
        sm: 'h-8',
        lg: 'h-10 ps-4',
      },
      // After size, so that the underline's padding wins. `default` adds nothing.
      variant: {
        default: '',
        underline: 'rounded-none border-x-0 border-t-0 bg-transparent ps-0 pe-6 focus-visible:ring-0 focus-visible:shadow-[inset_0_-1px_0_var(--color-ring)] aria-invalid:focus-visible:shadow-[inset_0_-1px_0_var(--color-destructive)] forced-colors:focus-visible:border-b-2',
        soft: 'border-transparent bg-muted',
      },
    },
    defaultVariants: {
      size: 'default',
      variant: 'default',
    },
  },
)

export type NativeSelectVariants = VariantProps<typeof nativeSelectVariants>

export interface NativeSelectProps {
  /** Initial value when the select is uncontrolled. Without it the browser picks the `selected` or first option. */
  defaultValue?: string | number
  /** Current value, bound with `v-model`. */
  modelValue?: string | number
  /** Height: `sm` (32px), `default` (36px) or `lg` (40px). A non-default size renders `data-size`. */
  size?: NativeSelectVariants['size']
  /**
   * Surface style. `default` is the bordered field, `underline` only a bottom rule, `soft` a borderless muted fill. A
   * non-default variant renders `data-variant`.
   */
  variant?: NativeSelectVariants['variant']
  /** Marks the control as invalid: sets `aria-invalid="true"`. Inside an `ElfField` the field's own invalid state applies too. */
  invalid?: boolean
  /** Extra classes for the wrapper (width, margin), merged through `cn()`. Other attributes go to the `<select>`. */
  class?: HTMLAttributes['class']
}

export interface NativeSelectOptionProps {
  /** Extra classes, merged with the base classes through `cn()`. */
  class?: HTMLAttributes['class']
}

export interface NativeSelectOptGroupProps {
  /** Extra classes, merged with the base classes through `cn()`. */
  class?: HTMLAttributes['class']
}
