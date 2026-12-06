import type { HTMLAttributes } from 'vue'
import type { AutocompleteSuggestion } from './autocomplete'

export { default as Autocomplete } from './Autocomplete.vue'
export { suggestionGroup, suggestionLabel } from './autocomplete'
export type { AutocompleteSuggestion } from './autocomplete'

export interface AutocompleteProps {
  /** The text, bound with `v-model`. It is always what the user typed or picked: any text is a valid value. */
  modelValue?: string
  /** Initial text when uncontrolled. */
  defaultValue?: string
  /** Whether the list is open (`v-model:open`). */
  open?: boolean
  /** Suggestions: strings, or objects with a `label` (and optional `group` and `disabled`). Use `getLabel` and `getGroup` for other shapes. */
  suggestions?: AutocompleteSuggestion[]
  /** Text of an object suggestion. Defaults to its `label`, `value` or `name` field. */
  getLabel?: (suggestion: AutocompleteSuggestion) => string
  /** Group heading of an object suggestion. Defaults to its `group` field. Suggestions without one come first. */
  getGroup?: (suggestion: AutocompleteSuggestion) => string | undefined
  /** Shows a spinner in the field and a loading row while there are no suggestions yet (async search). */
  loading?: boolean
  /** Turns the built-in filtering off. Set it when `suggestions` are already filtered, for example by the server. */
  ignoreFilter?: boolean
  /** Open the list when the input receives focus. */
  openOnFocus?: boolean
  /** Placeholder text. */
  placeholder?: string
  /** Text of the empty state. Defaults to the locale message `noResults`. */
  noResultsText?: string
  /** Disables the field. */
  disabled?: boolean
  /** Name of the field for form submission; the typed text is submitted. */
  name?: string
  /** Marks the field as required for form validation. */
  required?: boolean
  /** Marks the field as invalid: sets `aria-invalid="true"` and the destructive border and ring. */
  invalid?: boolean
  /**
   * Frosted-glass surface for the field and the list: a translucent background with a backdrop blur, a soft edge and an inner
   * top highlight, drawn from the theme tokens `--elf-glass-*`. Use it over imagery or gradients. It falls back to the opaque
   * surface when `backdrop-filter` is unsupported, under `prefers-reduced-transparency: reduce` and in forced-colors mode.
   * The field and the list render `data-glass`.
   */
  glass?: boolean
  /** Extra classes for the field (the bordered surface), merged with the base classes through `cn()`. */
  class?: HTMLAttributes['class']
  /** Extra classes for the list. */
  listClass?: HTMLAttributes['class']
}
