<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { Search } from '@lucide/vue'
import { ListboxFilter } from 'reka-ui'
import { nextTick, onMounted, watch } from 'vue'
import { useElfLocale } from '../../composables/use-elf-locale'
import { cn } from '../../lib/utils'
import { useCommandContext } from './context'

defineOptions({
  inheritAttrs: false,
})

const props = defineProps<{
  /** Placeholder text. Defaults to the locale message `commandPlaceholder`. */
  placeholder?: string
  /** Focus the input when it mounts. */
  autoFocus?: boolean
  /** Extra classes for the input, merged with the base classes through `cn()`. */
  class?: HTMLAttributes['class']
}>()

const { t } = useElfLocale()
const command = useCommandContext()

function onSearch(value: string | undefined) {
  if (command)
    command.search.value = value ?? ''
}

// Reka highlights the first item on input, before filtered items leave the DOM: highlight again once they have.
if (command) {
  watch(command.search, async () => {
    await nextTick()
    command.highlightFirst()
  })
  onMounted(async () => {
    await nextTick()
    command.highlightFirst()
  })
}
</script>

<template>
  <div data-slot="command-input-wrapper" class="flex h-11 items-center gap-2 border-b px-3">
    <Search class="size-4 shrink-0 text-muted-foreground" aria-hidden="true" />
    <ListboxFilter
      data-slot="command-input"
      v-bind="$attrs"
      :model-value="command?.search.value"
      :auto-focus="props.autoFocus"
      role="combobox"
      aria-expanded="true"
      aria-autocomplete="list"
      :aria-controls="command?.listId"
      :aria-label="($attrs['aria-label'] as string | undefined) ?? props.placeholder ?? t('commandPlaceholder')"
      :placeholder="props.placeholder ?? t('commandPlaceholder')"
      autocomplete="off"
      :class="cn(
        'flex h-10 w-full min-w-0 rounded-md bg-transparent py-3 text-base text-foreground outline-hidden placeholder:text-muted-foreground disabled:cursor-not-allowed disabled:opacity-50 md:text-sm',
        props.class,
      )"
      @update:model-value="onSearch"
    />
  </div>
</template>
