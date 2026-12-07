import type { HTMLAttributes } from 'vue'

export { default as Textarea } from './Textarea.vue'

/**
 * Classes each non-default `variant` adds on top of the default textarea classes (merged through tailwind-merge, so the
 * default textarea keeps exactly the classes it always had).
 */
export const textareaVariantClasses = {
  default: '',
  underline: 'rounded-none border-x-0 border-t-0 bg-transparent px-0 focus-visible:ring-0 focus-visible:shadow-[inset_0_-1px_0_var(--color-ring)] aria-invalid:focus-visible:shadow-[inset_0_-1px_0_var(--color-destructive)] forced-colors:focus-visible:border-b-2',
  soft: 'border-transparent bg-muted',
} as const

/** Surface style of `ElfTextarea`. */
export type TextareaVariant = keyof typeof textareaVariantClasses

export interface TextareaProps {
  /** Initial value when the textarea is uncontrolled. */
  defaultValue?: string
  /** Current value, bound with `v-model`. */
  modelValue?: string
  /**
   * Surface style. `default` is the bordered field. `underline` is a quiet field: only a bottom rule, no background, no
   * radius and no horizontal padding; on focus the rule turns the `ring` colour and doubles to 2px. `soft` is a borderless
   * muted fill. A non-default variant renders `data-variant`.
   */
  variant?: TextareaVariant
  /** Grow and shrink with the content. Set a `max-h-*` class to cap the height; the textarea then scrolls. */
  autoResize?: boolean
  /** Marks the textarea as invalid: sets `aria-invalid="true"` and the destructive border and ring. */
  invalid?: boolean
  /** Visible lines. With `autoResize` this is the minimum height. */
  rows?: number
  /** Maximum number of characters the user can enter. */
  maxlength?: number
  /**
   * Frosted-glass surface: a translucent background with a backdrop blur, a soft edge and an inner top highlight, drawn
   * from the theme tokens `--elf-glass-*`. Use it over imagery or gradients and keep the text short. It falls back to the
   * opaque surface when `backdrop-filter` is unsupported, under `prefers-reduced-transparency: reduce` and in
   * forced-colors mode. The textarea renders `data-glass`. It replaces the `soft` fill and does not apply to `underline`,
   * which has no surface.
   */
  glass?: boolean
  /** Extra classes, merged with the base classes through `cn()`. */
  class?: HTMLAttributes['class']
}
