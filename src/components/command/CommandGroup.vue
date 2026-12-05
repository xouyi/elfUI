<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { ListboxGroup, ListboxGroupLabel } from 'reka-ui'
import { computed, provide } from 'vue'
import { cn } from '../../lib/utils'
import { commandGroupContextKey, createItemRegistry, useCommandContext } from './context'

const props = defineProps<{
  /** Heading shown above the items. Use the `heading` slot for custom content. */
  heading?: string
  /** Extra classes, merged with the base classes through `cn()`. */
  class?: HTMLAttributes['class']
}>()

const command = useCommandContext()
const items = createItemRegistry()
provide(commandGroupContextKey, { items })

// A group disappears while the search text matches none of its items.
const visible = computed(() => {
  if (!command || !command.shouldFilter.value || !command.search.value)
    return true
  for (const match of items.values()) {
    if (match.value)
      return true
  }
  return false
})
</script>

<template>
  <ListboxGroup v-show="visible" data-slot="command-group" :class="cn('overflow-hidden', props.class)">
    <ListboxGroupLabel v-if="props.heading || $slots.heading" data-slot="command-group-heading" class="px-2 py-1.5 text-xs font-medium text-muted-foreground">
      <slot name="heading">
        {{ props.heading }}
      </slot>
    </ListboxGroupLabel>
    <slot />
  </ListboxGroup>
</template>
