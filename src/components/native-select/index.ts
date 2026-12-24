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

/**
 * A `multiple` select is a list box: as tall as its rows, with inset, rounded option rows. The chosen fill is a gradient
 * and its text uses `-webkit-text-fill-color`: a focused list in Chromium overrides both `background-color` and `color`.
 */
export const nativeSelectListClass = 'h-auto py-1 ps-1 pe-1 [&_optgroup]:bg-transparent [&_option]:rounded-sm [&_option]:bg-transparent [&_option]:px-2 [&_option]:py-1 [&_option:checked]:bg-[linear-gradient(var(--color-accent),var(--color-accent))] [&_option:checked]:text-accent-foreground [&_option:checked]:[-webkit-text-fill-color:var(--color-accent-foreground)]'

export type NativeSelectVariants = VariantProps<typeof nativeSelectVariants>

/** One option value, or an array of them for a `multiple` select. */
export type NativeSelectValue = string | number | (string | number)[]

export interface NativeSelectProps<T extends NativeSelectValue = string | number> {
  /**
   * Initial value when the select is uncontrolled. A `string | number`, or an array of them with
   * `multiple`. Without it the browser picks the `selected` options (or, without `multiple`, the first one).
   */
  defaultValue?: T
  /** Current value, bound with `v-model`: a `string | number`, or an array of them with `multiple`. */
  modelValue?: T
  /**
   * Choose several options from a list box. `v-model` is then an array of the chosen values, in option order, and the
   * chevron is hidden.
   */
  multiple?: boolean
  /** Visible rows of a `multiple` list box, rendered as the native `size` attribute. Ignored without `multiple`. */
  rows?: number
  /**
   * Frosted-glass surface: a translucent background with a backdrop blur, a soft edge and an inner top highlight, drawn
   * from the theme tokens `--elf-glass-*`. Use it over imagery or gradients. It falls back to the opaque surface when
   * `backdrop-filter` is unsupported, under `prefers-reduced-transparency: reduce` and in forced-colors mode. The select
   * renders `data-glass`. It does not apply to `underline`, which has no surface.
   */
  glass?: boolean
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
