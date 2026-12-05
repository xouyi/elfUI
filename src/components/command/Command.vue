<script setup lang="ts">
import type { HTMLAttributes, Ref } from 'vue'
import { useVModel } from '@vueuse/core'
import { ListboxRoot } from 'reka-ui'
import { computed, provide, ref, toRef, useId } from 'vue'
import { glassClasses } from '../../lib/glass'
import { cn } from '../../lib/utils'
import { commandContextKey, createItemRegistry, defaultCommandFilter } from './context'

const props = withDefaults(defineProps<{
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
}>(), {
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
