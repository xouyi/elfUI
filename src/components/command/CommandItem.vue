<script setup lang="ts">
import type { CommandItemProps } from './index'
import { ListboxItem } from 'reka-ui'
import { computed, inject, onBeforeUnmount, useId } from 'vue'
import { cn } from '../../lib/utils'
import { commandGroupContextKey, useCommandContext } from './context'

const props = defineProps<CommandItemProps>()
const emits = defineEmits<{
  /** Emitted when the item is chosen with Enter or a click. Call `event.preventDefault()` to keep the command open state untouched. */
  (e: 'select', event: CustomEvent<{ originalEvent: PointerEvent | KeyboardEvent, value?: unknown }>): void
}>()

const command = useCommandContext()
const group = inject(commandGroupContextKey, null)
const id = useId()

const searchable = computed(() => [
  props.textValue,
  typeof props.value === 'string' || typeof props.value === 'number' ? String(props.value) : undefined,
  ...(props.keywords ?? []),
].filter(Boolean).join(' '))

const visible = computed(() => {
  if (!command || !command.shouldFilter.value || !command.search.value || !searchable.value)
    return true
  return command.filter(searchable.value, command.search.value)
})

command?.items.set(id, visible)
group?.items.set(id, visible)
onBeforeUnmount(() => {
  command?.items.delete(id)
  group?.items.delete(id)
})

function onSelect(event: CustomEvent<{ originalEvent: PointerEvent | KeyboardEvent, value?: unknown }>) {
  // The command is an action list, not a selection: keep Reka from marking the item as selected.
  event.preventDefault()
  emits('select', event)
}
</script>

<template>
  <ListboxItem
    v-if="visible"
    data-slot="command-item"
    :value="props.value"
    :disabled="props.disabled"
    :aria-disabled="props.disabled ? 'true' : undefined"
    :class="cn(
      'relative flex w-full cursor-default items-center gap-2 rounded-sm px-2 py-2 text-base outline-hidden select-none md:py-1.5 md:text-sm',
      'data-[highlighted]:bg-accent data-[highlighted]:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50',
      '[&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*=size-])]:size-4',
      props.class,
    )"
    @select="onSelect"
  >
    <slot />
  </ListboxItem>
</template>
