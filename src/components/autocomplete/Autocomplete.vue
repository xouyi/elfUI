<script setup lang="ts">
import type { AutocompleteProps } from './index'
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

const props = withDefaults(defineProps<AutocompleteProps>(), {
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
