<script setup lang="ts">
import type { SidenoteProps } from './index'
import { useMediaQuery } from '@vueuse/core'
import { computed, onBeforeUnmount, provide, ref, useId } from 'vue'
import { cn } from '../../lib/utils'
import { useNotes } from '../footnote/context'
import { sidenoteContextKey } from './context'
import SidenoteRef from './SidenoteRef.vue'

const props = withDefaults(defineProps<SidenoteProps>(), {
  numbered: false,
  marker: '*',
  side: 'end',
})

const generatedId = useId()
const noteId = computed(() => props.id ?? `sidenote-${generatedId}`)
const open = ref(false)
const wide = useMediaQuery('(min-width: 1024px)')
const notes = useNotes()

// Registered during setup so numbers follow document order.
if (props.numbered && notes) {
  notes.registerSidenote(generatedId)
  onBeforeUnmount(() => notes.unregisterSidenote(generatedId))
}

const number = computed(() => {
  if (!props.numbered || !notes) return undefined
  const index = notes.sidenotes.indexOf(generatedId)
  return index >= 0 ? index + 1 : undefined
})

provide(sidenoteContextKey, {
  noteId: noteId.value,
  open,
  wide,
  marker: computed(() => (number.value !== undefined ? String(number.value) : props.marker)),
  number,
  toggle: () => {
    open.value = !open.value
  },
})
</script>

<template>
  <span data-slot="sidenote" :data-side="props.side" :data-open="open ? 'true' : 'false'">
    <SidenoteRef />
    <span
      :id="noteId"
      role="note"
      tabindex="-1"
      data-slot="sidenote-note"
      data-elf-corner="flat"
      :data-open="open ? 'true' : 'false'"
      :class="cn(
        'hidden rounded-sm border-s border-border py-1 ps-3 text-sm leading-normal text-muted-foreground outline-none focus-visible:ring-3 focus-visible:ring-ring/50 data-[open=true]:my-2 data-[open=true]:block',
        'lg:my-0 lg:block lg:w-(--elf-sidenote-width,15rem) lg:border-s-0 lg:py-0 lg:ps-0',
        props.side === 'end'
          ? 'lg:float-end lg:clear-end lg:-me-[calc(var(--elf-sidenote-width,15rem)+1.5rem)]'
          : 'lg:float-start lg:clear-start lg:-ms-[calc(var(--elf-sidenote-width,15rem)+1.5rem)] lg:me-6',
        props.class,
      )"
    >
      <span v-if="number !== undefined" aria-hidden="true" class="me-1 font-medium text-foreground tabular-nums">{{ number }}</span>
      <slot />
    </span>
  </span>
</template>
