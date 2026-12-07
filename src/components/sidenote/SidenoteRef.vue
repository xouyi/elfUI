<script setup lang="ts">
import type { SidenoteRefProps } from './index'
import { useElfLocale } from '../../composables/use-elf-locale'
import { cn } from '../../lib/utils'
import VisuallyHidden from '../visually-hidden/VisuallyHidden.vue'
import { useSidenote } from './context'

const props = defineProps<SidenoteRefProps>()
const { t } = useElfLocale()
const note = useSidenote()

function onClick() {
  // In the margin the note is always visible, so the marker takes the reader to it. Inline, the marker opens and closes it.
  if (note.wide.value) document.getElementById(note.noteId)?.focus()
  else note.toggle()
}
</script>

<template>
  <sup data-slot="sidenote-ref" class="text-[0.75em] leading-none">
    <button
      type="button"
      :aria-describedby="note.noteId"
      :aria-controls="note.noteId"
      :aria-expanded="note.wide.value ? undefined : note.open.value"
      :class="cn('rounded-sm px-0.5 font-medium text-foreground underline decoration-primary underline-offset-2 outline-none focus-visible:ring-3 focus-visible:ring-ring/50', props.class)"
      @click="onClick"
    ><VisuallyHidden>{{ t('sidenote') }} </VisuallyHidden>{{ note.marker.value }}</button>
  </sup>
</template>
