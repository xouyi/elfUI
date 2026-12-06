import type { ComboboxTriggerProps as RekaComboboxTriggerProps, ComboboxSeparatorProps as RekaComboboxSeparatorProps, ComboboxContentProps, ComboboxLabelProps as RekaComboboxLabelProps, ComboboxItemIndicatorProps as RekaComboboxItemIndicatorProps, ComboboxItemProps as RekaComboboxItemProps, ComboboxInputProps as RekaComboboxInputProps, ComboboxGroupProps as RekaComboboxGroupProps, ComboboxEmptyProps as RekaComboboxEmptyProps, ComboboxCancelProps as RekaComboboxCancelProps, ComboboxAnchorProps as RekaComboboxAnchorProps, ComboboxRootProps } from 'reka-ui'
import type { HTMLAttributes } from 'vue'
import type { ElfPortalProps } from '../../composables/use-elf-config'

export { default as Combobox } from './Combobox.vue'
export { default as ComboboxAnchor } from './ComboboxAnchor.vue'
export { default as ComboboxCancel } from './ComboboxCancel.vue'
export { default as ComboboxEmpty } from './ComboboxEmpty.vue'
export { default as ComboboxGroup } from './ComboboxGroup.vue'
export { default as ComboboxInput } from './ComboboxInput.vue'
export { default as ComboboxItem } from './ComboboxItem.vue'
export { default as ComboboxItemIndicator } from './ComboboxItemIndicator.vue'
export { default as ComboboxLabel } from './ComboboxLabel.vue'
export { default as ComboboxList } from './ComboboxList.vue'
export { default as ComboboxSeparator } from './ComboboxSeparator.vue'
export { default as ComboboxTrigger } from './ComboboxTrigger.vue'

export interface ComboboxProps extends ComboboxRootProps {
  /** Extra classes, merged with the base classes through `cn()`. */
  class?: HTMLAttributes['class']
}

export interface ComboboxAnchorProps extends RekaComboboxAnchorProps {
  /** Extra classes, merged with the base classes through `cn()`. */
  class?: HTMLAttributes['class']
  /** Marks the field as invalid: sets `aria-invalid="true"` and the destructive border and ring. */
  invalid?: boolean
  /**
   * Frosted-glass surface: a translucent background with a backdrop blur, a soft edge and an inner top highlight, drawn
   * from the theme tokens `--elf-glass-*`. Use it over imagery or gradients. It falls back to the opaque field surface
   * when `backdrop-filter` is unsupported, under `prefers-reduced-transparency: reduce` and in forced-colors mode. The
   * element renders `data-glass`.
   */
  glass?: boolean
}

export interface ComboboxCancelProps extends RekaComboboxCancelProps {
  /** Extra classes, merged with the base classes through `cn()`. */
  class?: HTMLAttributes['class']
  /** Accessible name of the clear button. Defaults to the locale message `clear`. */
  label?: string
}

export interface ComboboxEmptyProps extends RekaComboboxEmptyProps {
  /** Extra classes, merged with the base classes through `cn()`. */
  class?: HTMLAttributes['class']
}

export interface ComboboxGroupProps extends RekaComboboxGroupProps {
  /** Extra classes, merged with the base classes through `cn()`. */
  class?: HTMLAttributes['class']
}

export interface ComboboxInputProps extends RekaComboboxInputProps {
  /** Extra classes, merged with the base classes through `cn()`. */
  class?: HTMLAttributes['class']
  /** Placeholder text. Defaults to the locale message `searchPlaceholder`. */
  placeholder?: string
}

export interface ComboboxItemProps extends RekaComboboxItemProps {
  /** Extra classes, merged with the base classes through `cn()`. */
  class?: HTMLAttributes['class']
}

export interface ComboboxItemIndicatorProps extends RekaComboboxItemIndicatorProps {
  /** Extra classes, merged with the base classes through `cn()`. */
  class?: HTMLAttributes['class']
}

export interface ComboboxLabelProps extends RekaComboboxLabelProps {
  /** Extra classes, merged with the base classes through `cn()`. */
  class?: HTMLAttributes['class']
}

export interface ComboboxListProps extends ComboboxContentProps, ElfPortalProps {
  /** Extra classes, merged with the base classes through `cn()`. */
  class?: HTMLAttributes['class']
  /**
   * Frosted-glass surface: a translucent background with a backdrop blur, a soft edge and an inner top highlight, drawn
   * from the theme tokens `--elf-glass-*`. Text uses `text-foreground`. It falls back to the opaque popover surface when
   * `backdrop-filter` is unsupported, under `prefers-reduced-transparency: reduce` and in forced-colors mode. The
   * element renders `data-glass`.
   */
  glass?: boolean
}

export interface ComboboxSeparatorProps extends RekaComboboxSeparatorProps {
  /** Extra classes, merged with the base classes through `cn()`. */
  class?: HTMLAttributes['class']
}

export interface ComboboxTriggerProps extends RekaComboboxTriggerProps {
  /** Extra classes, merged with the base classes through `cn()`. */
  class?: HTMLAttributes['class']
  /** Accessible name of the toggle button. Defaults to the locale message `search`. */
  label?: string
}
