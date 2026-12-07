import type { VariantProps } from 'class-variance-authority'
import type { HTMLAttributes } from 'vue'
import { cva } from 'class-variance-authority'

export { default as Input } from './Input.vue'

/**
 * Input surface. The `default` variant and the `default` size add no classes, so the default input keeps exactly the
 * classes it always had; `underline`, `soft`, `sm` and `lg` are layered on top through tailwind-merge.
 */
export const inputVariants = cva(
  [
    'h-9 w-full min-w-0 rounded-md border border-field bg-field-bg px-3 py-1 text-base text-foreground transition-[color,box-shadow] outline-none selection:bg-primary selection:text-primary-foreground file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 md:text-sm',
    'focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50',
    'aria-invalid:border-destructive aria-invalid:ring-destructive/30',
  ],
  {
    variants: {
      // Size comes first so that a variant's padding (underline: none) wins over the size's padding.
      size: {
        default: '',
        sm: 'h-8 px-2.5',
        lg: 'h-10 px-4',
      },
      variant: {
        default: '',
        // Only a bottom rule on a transparent background. On focus the rule turns `ring` and doubles to 2px (an inset
        // shadow, so nothing moves); in forced-colors mode, where shadows are dropped, the border itself grows.
        underline: 'rounded-none border-x-0 border-t-0 bg-transparent px-0 focus-visible:ring-0 focus-visible:shadow-[inset_0_-1px_0_var(--color-ring)] aria-invalid:focus-visible:shadow-[inset_0_-1px_0_var(--color-destructive)] forced-colors:focus-visible:border-b-2',
        // A borderless muted fill. The transparent border keeps the size and shows the `ring` colour on focus.
        soft: 'border-transparent bg-muted',
      },
    },
    defaultVariants: {
      size: 'default',
      variant: 'default',
    },
  },
)

export type InputVariants = VariantProps<typeof inputVariants>

export interface InputProps {
  /** Initial value when the input is uncontrolled. */
  defaultValue?: string | number
  /** Current value, bound with `v-model`. */
  modelValue?: string | number
  /**
   * Surface style. `default` is the bordered field. `underline` is a quiet field: only a bottom rule, no background, no
   * radius and no horizontal padding; on focus the rule turns the `ring` colour and doubles to 2px. Put the label above it
   * (an `ElfField` does). `soft` is a borderless muted fill for dense forms and toolbars. A non-default variant renders
   * `data-variant`.
   */
  variant?: InputVariants['variant']
  /** Height and horizontal padding: `sm` (32px), `default` (36px) or `lg` (40px). A non-default size renders `data-size`. */
  size?: InputVariants['size']
  /**
   * Frosted-glass surface: a translucent background with a backdrop blur, a soft edge and an inner top highlight, drawn
   * from the theme tokens `--elf-glass-*`. Use it over imagery or gradients and keep the text short. It falls back to the
   * opaque surface when `backdrop-filter` is unsupported, under `prefers-reduced-transparency: reduce` and in
   * forced-colors mode. The input renders `data-glass`. It replaces the `soft` fill and does not apply to `underline`,
   * which has no surface.
   */
  glass?: boolean
  /** Marks the control as invalid: sets `aria-invalid="true"` and the destructive border and ring. Inside an `ElfField` the field's own invalid state applies too. */
  invalid?: boolean
  /** Extra classes, merged with the base classes through `cn()`. */
  class?: HTMLAttributes['class']
}
