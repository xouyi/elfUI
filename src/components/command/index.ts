import type { HTMLAttributes } from 'vue'
import type { DialogRootProps } from 'reka-ui'

export { default as Command } from './Command.vue'
export { default as CommandDialog } from './CommandDialog.vue'
export { default as CommandEmpty } from './CommandEmpty.vue'
export { default as CommandGroup } from './CommandGroup.vue'
export { default as CommandInput } from './CommandInput.vue'
export { default as CommandItem } from './CommandItem.vue'
export { default as CommandList } from './CommandList.vue'
export { default as CommandSeparator } from './CommandSeparator.vue'
export { default as CommandShortcut } from './CommandShortcut.vue'

export interface CommandProps {
  /** Current search text, bound with `v-model:search`. */
  search?: string
  /** Hide items that do not match the search text. Turn it off to filter on the server or with your own logic. */
  shouldFilter?: boolean
  /** Custom matcher: receives the item's searchable text (value, `textValue` and keywords) and the search text. */
  filter?: (searchable: string, search: string) => boolean
  /** Wrap the highlight from the last item to the first and the other way round. */
  loop?: boolean
  /** Disables every item. */
  disabled?: boolean
  /**
   * Frosted-glass surface: a translucent background with a backdrop blur, a soft edge and an inner top highlight, drawn
   * from the theme tokens `--elf-glass-*`. It falls back to the opaque popover surface when `backdrop-filter` is
   * unsupported, under `prefers-reduced-transparency: reduce` and in forced-colors mode. The element renders `data-glass`.
   */
  glass?: boolean
  /** Extra classes, merged with the base classes through `cn()`. */
  class?: HTMLAttributes['class']
}

export interface CommandDialogProps extends DialogRootProps {
  /** Accessible title of the dialog, hidden visually. Defaults to the locale message `search`. */
  title?: string
  /** Accessible description of the dialog, hidden visually. Defaults to the locale message `commandPlaceholder`. */
  description?: string
  /** Frosted-glass surface for the dialog and the command inside it. See `ElfCommand`. */
  glass?: boolean
  /** Extra classes for the dialog content, merged with the base classes through `cn()`. */
  class?: HTMLAttributes['class']
  /** Extra classes for the command inside the dialog. */
  commandClass?: HTMLAttributes['class']
}

export interface CommandEmptyProps {
  /** Extra classes, merged with the base classes through `cn()`. */
  class?: HTMLAttributes['class']
}

export interface CommandGroupProps {
  /** Heading shown above the items. Use the `heading` slot for custom content. */
  heading?: string
  /** Extra classes, merged with the base classes through `cn()`. */
  class?: HTMLAttributes['class']
}

export interface CommandInputProps {
  /** Placeholder text. Defaults to the locale message `commandPlaceholder`. */
  placeholder?: string
  /** Focus the input when it mounts. */
  autoFocus?: boolean
  /** Extra classes for the input, merged with the base classes through `cn()`. */
  class?: HTMLAttributes['class']
}

export interface CommandItemProps {
  /** Value of the item, passed to the `select` event. A string value is also searched. */
  value: string | number | Record<string, unknown>
  /** Text searched in addition to the value. Use it when the visible label differs from the value. */
  textValue?: string
  /** Extra search terms that match the item without being shown. */
  keywords?: string[]
  /** The item cannot be highlighted or selected. */
  disabled?: boolean
  /** Extra classes, merged with the base classes through `cn()`. */
  class?: HTMLAttributes['class']
}

export interface CommandListProps {
  /** Accessible name of the list. Defaults to the locale message `search`. */
  label?: string
  /** Extra classes, merged with the base classes through `cn()`. */
  class?: HTMLAttributes['class']
}

export interface CommandSeparatorProps {
  /** Extra classes, merged with the base classes through `cn()`. */
  class?: HTMLAttributes['class']
}

export interface CommandShortcutProps {
  /** Extra classes, merged with the base classes through `cn()`. */
  class?: HTMLAttributes['class']
}
