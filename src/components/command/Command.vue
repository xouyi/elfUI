<script setup lang="ts">
import type { CommandProps } from './index'
import type { Ref } from 'vue'
import { useVModel } from '@vueuse/core'
import { ListboxRoot } from 'reka-ui'
import { computed, provide, ref, toRef, useId } from 'vue'
import { glassClasses } from '../../lib/glass'
import { cn } from '../../lib/utils'
import { commandContextKey, createItemRegistry, defaultCommandFilter } from './context'

const props = withDefaults(defineProps<CommandProps>(), {
  search: undefined,
  shouldFilter: true,
  filter: defaultCommandFilter,
  loop: false,
  disabled: false,
  glass: false,
})
const emits = defineEmits<{
  /** Emitted with the new search text. */
  (e: 'update:search', value: string): void
}>()

const search = useVModel(props, 'search', emits, { passive: true, defaultValue: '' })
const listbox = ref<{ highlightFirstItem: () => void } | null>(null)
const items = createItemRegistry()
const visibleCount = computed(() => {
  let count = 0
  for (const visible of items.values()) {
    if (visible.value)
      count++
  }
  return count
})

provide(commandContextKey, {
  search: search as Ref<string>,
  shouldFilter: toRef(props, 'shouldFilter'),
  filter: (searchable, term) => props.filter(searchable, term),
  items,
  visibleCount,
  listId: useId(),
  highlightFirst: () => listbox.value?.highlightFirstItem(),
})
</script>

<template>
  <ListboxRoot
    ref="listbox"
    data-slot="command"
    data-elf-corner="sm"
    :data-glass="props.glass ? '' : undefined"
    :disabled="props.disabled"
    :loop="props.loop"
    highlight-on-hover
    :class="cn(
      'flex h-full w-full flex-col overflow-hidden rounded-md border bg-popover text-popover-foreground',
      props.glass && [glassClasses, 'text-foreground'],
      props.class,
    )"
  >
    <slot />
  </ListboxRoot>
</template>
