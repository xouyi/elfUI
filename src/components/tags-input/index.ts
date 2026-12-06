import type { TagsInputClearProps as RekaClearProps, TagsInputInputProps as RekaInputProps, TagsInputItemDeleteProps as RekaItemDeleteProps, TagsInputItemProps as RekaItemProps, TagsInputItemTextProps as RekaItemTextProps, TagsInputRootProps } from 'reka-ui'
import type { HTMLAttributes } from 'vue'

export { default as TagsInput } from './TagsInput.vue'
export { default as TagsInputClear } from './TagsInputClear.vue'
export { default as TagsInputInput } from './TagsInputInput.vue'
export { default as TagsInputItem } from './TagsInputItem.vue'
export { default as TagsInputItemDelete } from './TagsInputItemDelete.vue'
export { default as TagsInputItemText } from './TagsInputItemText.vue'

/** The field surface: tags and the text input wrap inside one border, one focus ring and one invalid state. */
export const tagsInputClass = 'flex min-h-9 w-full min-w-0 flex-wrap items-center gap-1.5 rounded-md border border-field bg-field-bg px-2 py-1 text-base text-foreground transition-[color,box-shadow] md:text-sm has-[input:focus-visible]:border-ring has-[input:focus-visible]:ring-3 has-[input:focus-visible]:ring-ring/50 has-[input[aria-invalid=true]]:border-destructive has-[input[aria-invalid=true]]:ring-destructive/30 data-[disabled]:cursor-not-allowed data-[disabled]:border-border data-[disabled]:bg-transparent'

export interface TagsInputProps extends TagsInputRootProps {
  /** Marks the control as invalid: sets `aria-invalid="true"` and the destructive border and ring. Inside an `ElfField` the field's own invalid state applies too. */
  invalid?: boolean
  /** Current tags, bound with `v-model`. */
  modelValue?: string[] | null
  /** Initial tags when uncontrolled. */
  defaultValue?: string[]
  /** Text shown in the input while it is empty. Defaults to the locale text `addTag`. */
  placeholder?: string
  /** Show a button that removes every tag while at least one tag exists. Only applies to the automatic layout. */
  clearable?: boolean
  /** Accessible name of the clear button. Defaults to the locale text `clear`. */
  clearLabel?: string
  /**
   * Frosted-glass surface: a translucent background with a backdrop blur, a soft edge and an inner top highlight, drawn
   * from the theme tokens `--elf-glass-*`. Use it over imagery or gradients. It falls back to the opaque surface when
   * `backdrop-filter` is unsupported, under `prefers-reduced-transparency: reduce` and in forced-colors mode.
   * The field renders `data-glass`.
   */
  glass?: boolean
  /** Extra classes, merged with the base classes through `cn()`. */
  class?: HTMLAttributes['class']
}

export interface TagsInputItemProps extends RekaItemProps {
  /** Extra classes, merged with the base classes through `cn()`. */
  class?: HTMLAttributes['class']
}

export interface TagsInputItemTextProps extends RekaItemTextProps {
  /** Extra classes, merged with the base classes through `cn()`. */
  class?: HTMLAttributes['class']
}

export interface TagsInputItemDeleteProps extends RekaItemDeleteProps {
  /** Accessible name of the button. Defaults to the locale text `removeItem` with the tag text. */
  label?: string
  /** Extra classes, merged with the base classes through `cn()`. */
  class?: HTMLAttributes['class']
}

export interface TagsInputInputProps extends RekaInputProps {
  /** Extra classes, merged with the base classes through `cn()`. */
  class?: HTMLAttributes['class']
}

export interface TagsInputClearProps extends RekaClearProps {
  /** Accessible name of the button. Defaults to the locale text `clear`. */
  label?: string
  /** Extra classes, merged with the base classes through `cn()`. */
  class?: HTMLAttributes['class']
}
