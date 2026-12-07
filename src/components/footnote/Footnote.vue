<script setup lang="ts">
import type { FootnoteProps } from './index'
import { computed, onBeforeUnmount, useId, useSlots } from 'vue'
import { useElfLocale } from '../../composables/use-elf-locale'
import { cn } from '../../lib/utils'
import VisuallyHidden from '../visually-hidden/VisuallyHidden.vue'
import { footnoteNoteId, footnoteRefId, useNotes } from './context'

const props = defineProps<FootnoteProps>()
const slots = useSlots()
const { t } = useElfLocale()
const notes = useNotes()
const uid = useId()

if (notes) {
  // Registered during setup, so the number follows document order.
  notes.registerFootnote(props.id, uid, slots.default ? () => slots.default?.() : undefined)
  onBeforeUnmount(() => notes.unregisterFootnote(props.id, uid))
}
else if (import.meta.env?.DEV) {
  console.warn('[ElfFootnote] Wrap the text and ElfReferences in ElfNotes so notes can be numbered.')
}

const entryIndex = computed(() => notes?.footnotes.findIndex(entry => entry.id === props.id) ?? -1)
const number = computed(() => (entryIndex.value >= 0 ? entryIndex.value + 1 : undefined))
const refIndex = computed(() => Math.max(0, notes?.footnotes[entryIndex.value]?.refs.indexOf(uid) ?? 0))
const prefix = notes?.prefix ?? 'notes'

function go(event: MouseEvent) {
  event.preventDefault()
  // Move focus to the note, so keyboard and screen reader users continue reading there.
  document.getElementById(footnoteNoteId(prefix, props.id))?.focus()
}
</script>

<template>
  <sup data-slot="footnote" :class="cn('text-[0.75em] leading-none', props.class)">
    <a
      :id="footnoteRefId(prefix, props.id, refIndex)"
      :href="`#${footnoteNoteId(prefix, props.id)}`"
      role="doc-noteref"
      data-slot="footnote-ref"
      class="rounded-sm px-0.5 font-medium text-foreground underline decoration-primary underline-offset-2 outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
      @click="go"
    ><VisuallyHidden>{{ t('footnote') }} </VisuallyHidden>{{ number ?? '?' }}</a>
  </sup>
</template>
