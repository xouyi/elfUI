<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import type { AutocompleteSuggestion } from './autocomplete'
import { reactiveOmit } from '@vueuse/core'
import { AutocompleteInput, AutocompleteRoot, useForwardPropsEmits } from 'reka-ui'
import { computed } from 'vue'
import { useElfLocale } from '../../composables/use-elf-locale'
import { ComboboxAnchor, ComboboxEmpty, ComboboxGroup, ComboboxItem, ComboboxLabel, ComboboxList } from '../combobox'
import { Spinner } from '../spinner'
import { suggestionGroup, suggestionLabel } from './autocomplete'

defineOptions({
  inheritAttrs: false,
})

const props = withDefaults(defineProps<{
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
}>(), {
  modelValue: undefined,
  open: undefined,
})

const emit = defineEmits<{
  /** Emitted with the text whenever it changes: typing or picking a suggestion. */
  (e: 'update:modelValue', value: string): void
  /** Emitted when the list opens or closes. */
  (e: 'update:open', value: boolean): void
  /** Emitted with the chosen suggestion (the original item) when the user picks one from the list. */
  (e: 'select', suggestion: AutocompleteSuggestion): void
}>()

defineSlots<{
  /** Content of one suggestion row. Receives the suggestion and its label. */
  item?: (props: { suggestion: AutocompleteSuggestion, label: string }) => unknown
  /** Replaces the empty state. */
  empty?: () => unknown
}>()

const { t } = useElfLocale()

const delegatedProps = reactiveOmit(props, 'class', 'listClass', 'suggestions', 'getLabel', 'getGroup', 'loading', 'placeholder', 'noResultsText', 'invalid', 'glass')
const forwarded = useForwardPropsEmits(delegatedProps, emit)

const label = (suggestion: AutocompleteSuggestion) => props.getLabel?.(suggestion) ?? suggestionLabel(suggestion)
const group = (suggestion: AutocompleteSuggestion) => props.getGroup?.(suggestion) ?? suggestionGroup(suggestion)
const disabled = (suggestion: AutocompleteSuggestion) => typeof suggestion === 'object' && suggestion.disabled === true

// Ungrouped suggestions first, then one group per heading in order of first appearance.
const groups = computed(() => {
  const result: { heading: string | undefined, items: AutocompleteSuggestion[] }[] = []
  for (const suggestion of props.suggestions ?? []) {
    const heading = group(suggestion)
    let entry = result.find(item => item.heading === heading)
    if (!entry) {
      entry = { heading, items: [] }
      result.push(entry)
    }
    entry.items.push(suggestion)
  }
  return result.sort((a, b) => Number(a.heading !== undefined) - Number(b.heading !== undefined))
})
const waiting = computed(() => props.loading && !props.suggestions?.length)
</script>

<template>
  <AutocompleteRoot
    data-slot="autocomplete"
    v-bind="forwarded"
    class="relative w-full"
  >
    <ComboboxAnchor :glass="props.glass" :invalid="props.invalid" :class="props.class">
      <AutocompleteInput
        data-slot="autocomplete-input"
        v-bind="$attrs"
        :placeholder="props.placeholder"
        :aria-busy="props.loading ? 'true' : undefined"
        :aria-invalid="props.invalid ? 'true' : undefined"
        class="h-8 min-w-16 flex-1 bg-transparent py-1 text-base text-foreground outline-none selection:bg-primary selection:text-primary-foreground placeholder:text-muted-foreground disabled:cursor-not-allowed md:text-sm"
      />
      <Spinner v-if="props.loading" size="sm" class="text-muted-foreground" />
    </ComboboxAnchor>
    <ComboboxList :glass="props.glass" :class="props.listClass">
      <div v-if="waiting" data-slot="autocomplete-loading" class="px-2 py-6 text-center text-sm text-muted-foreground">
        {{ t('loading') }}
      </div>
      <ComboboxEmpty v-else>
        <slot name="empty">
          {{ props.noResultsText ?? t('noResults') }}
        </slot>
      </ComboboxEmpty>
      <template v-for="entry in groups" :key="entry.heading ?? ''">
        <ComboboxGroup v-if="entry.heading !== undefined">
          <ComboboxLabel>{{ entry.heading }}</ComboboxLabel>
          <ComboboxItem
            v-for="(suggestion, index) in entry.items"
            :key="`${label(suggestion)}:${index}`"
            data-slot="autocomplete-item"
            :value="label(suggestion)"
            :disabled="disabled(suggestion)"
            @select="emit('select', suggestion)"
          >
            <slot name="item" :suggestion="suggestion" :label="label(suggestion)">
              {{ label(suggestion) }}
            </slot>
          </ComboboxItem>
        </ComboboxGroup>
        <template v-else>
          <ComboboxItem
            v-for="(suggestion, index) in entry.items"
            :key="`${label(suggestion)}:${index}`"
            data-slot="autocomplete-item"
            :value="label(suggestion)"
            :disabled="disabled(suggestion)"
            @select="emit('select', suggestion)"
          >
            <slot name="item" :suggestion="suggestion" :label="label(suggestion)">
              {{ label(suggestion) }}
            </slot>
          </ComboboxItem>
        </template>
      </template>
    </ComboboxList>
  </AutocompleteRoot>
</template>
