<script setup lang="ts">
import type { ReferencesProps } from './index'
import { useId } from 'vue'
import { useElfLocale } from '../../composables/use-elf-locale'
import { cn } from '../../lib/utils'
import { footnoteNoteId, footnoteRefId, useNotes } from './context'

const props = withDefaults(defineProps<ReferencesProps>(), {
  as: 'h2',
})

const { t } = useElfLocale()
const notes = useNotes()
const titleId = useId()

function back(event: MouseEvent, refId: string) {
  event.preventDefault()
  // Focus returns to the reference the reader came from.
  document.getElementById(refId)?.focus()
}
</script>

<template>
  <section
    v-if="notes && notes.footnotes.length > 0"
    data-slot="references"
    role="doc-endnotes"
    :aria-labelledby="titleId"
    :class="cn('mt-10 border-t border-border pt-4 text-sm', props.class)"
  >
    <component :is="props.as" :id="titleId" data-slot="references-title" class="mb-3 text-base font-semibold text-foreground">
      {{ props.title ?? t('references') }}
    </component>
    <ol class="list-decimal space-y-2 ps-6 marker:text-muted-foreground marker:tabular-nums">
      <li
        v-for="(entry, index) in notes.footnotes"
        :id="footnoteNoteId(notes.prefix, entry.id)"
        :key="entry.id"
        tabindex="-1"
        data-slot="references-item"
        class="rounded-sm ps-1 text-muted-foreground outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
      >
        <component :is="entry.content" v-if="entry.content" />
        <a
          v-for="(refId, refIndex) in entry.refs"
          :key="refId"
          :href="`#${footnoteRefId(notes.prefix, entry.id, refIndex)}`"
          role="doc-backlink"
          data-slot="references-backlink"
          :aria-label="refIndex === 0 ? t('footnoteBack', { number: index + 1 }) : `${t('footnoteBack', { number: index + 1 })} (${refIndex + 1})`"
          class="ms-1 rounded-sm px-0.5 text-foreground outline-none hover:underline focus-visible:ring-3 focus-visible:ring-ring/50"
          @click="back($event, footnoteRefId(notes.prefix, entry.id, refIndex))"
        ><span aria-hidden="true">↩</span></a>
      </li>
    </ol>
  </section>
</template>
