import type { HTMLAttributes } from 'vue'

export { default as Textarea } from './Textarea.vue'

export interface TextareaProps {
  /** Initial value when the textarea is uncontrolled. */
  defaultValue?: string
  /** Current value, bound with `v-model`. */
  modelValue?: string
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
   * forced-colors mode. The textarea renders `data-glass`.
   */
  glass?: boolean
  /** Extra classes, merged with the base classes through `cn()`. */
  class?: HTMLAttributes['class']
}
