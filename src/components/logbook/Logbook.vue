<script setup lang="ts">
import type { LogbookEntry, LogbookProps } from './index'
import { computed } from 'vue'
import { useElfLocale } from '../../composables/use-elf-locale'
import { cn } from '../../lib/utils'
import { Badge } from '../badge'
import { Button } from '../button'
import { Empty, EmptyDescription, EmptyHeader, EmptyTitle } from '../empty'
import { Textarea } from '../textarea'
import { logbookEntryVariants } from './index'

const props = defineProps<LogbookProps>()
const emit = defineEmits<{
  /** The composer was submitted with this (trimmed, non-empty) text. Clear `v-model:draft` in the handler. */
  submit: [text: string]
}>()
defineSlots<{
  /** Replaces the content of one entry (the article, its position and name stay). */
  entry?: (props: { entry: LogbookEntry, index: number }) => unknown
}>()

/** Text of the composer. */
const draft = defineModel<string>('draft', { default: '' })

const { t, locale } = useElfLocale()

const toDate = (value: LogbookEntry['time']) => new Date(value)
const valid = (d: Date) => !Number.isNaN(d.getTime())
const dayFormat = computed(() => new Intl.DateTimeFormat(locale.value.code, { dateStyle: 'full' }))
const timeFormat = computed(() => new Intl.DateTimeFormat(locale.value.code, props.groupBy === 'day' ? { timeStyle: 'short' } : { dateStyle: 'medium', timeStyle: 'short' }))

function when(entry: LogbookEntry) {
  const d = toDate(entry.time)
  return { iso: valid(d) ? d.toISOString() : undefined, text: valid(d) ? timeFormat.value.format(d) : String(entry.time) }
}
function groupLabel(entry: LogbookEntry) {
  if (typeof props.groupBy === 'function')
    return props.groupBy(entry)
  const d = toDate(entry.time)
  return valid(d) ? dayFormat.value.format(d) : String(entry.time)
}

// Runs of equal labels, in the order of `entries`; each item keeps its place in the whole feed for aria-posinset.
const groups = computed(() => {
  const out: { label?: string, items: { entry: LogbookEntry, index: number }[] }[] = []
  props.entries.forEach((entry, index) => {
    const label = props.groupBy ? groupLabel(entry) : undefined
    const last = out.at(-1)
    if (last && last.label === label)
      last.items.push({ entry, index })
    else
      out.push({ label, items: [{ entry, index }] })
  })
  return out
})

// APG Feed: Page Down / Page Up move focus between articles. Typing fields keep their own keys.
function onFeedKeydown(e: KeyboardEvent) {
  if ((e.key !== 'PageDown' && e.key !== 'PageUp') || (e.target as HTMLElement).closest('input, textarea, select, [contenteditable]'))
    return
  const articles = [...(e.currentTarget as HTMLElement).querySelectorAll<HTMLElement>('[data-slot="logbook-entry"]')]
  const current = articles.indexOf((e.target as HTMLElement).closest<HTMLElement>('[data-slot="logbook-entry"]')!)
  const next = articles[current + (e.key === 'PageDown' ? 1 : -1)]
  if (current >= 0 && next) {
    e.preventDefault()
    next.focus()
  }
}

function submit() {
  const text = draft.value.trim()
  if (text)
    emit('submit', text)
}
</script>

<template>
  <div data-slot="logbook" :class="cn('flex w-full flex-col gap-4', props.class)">
    <div v-if="!props.entries.length" data-slot="logbook-empty">
      <Empty>
        <EmptyHeader>
          <EmptyTitle>{{ t('logbookEmpty') }}</EmptyTitle>
          <EmptyDescription>{{ props.readonly ? t('logbookEmptyReadonly') : t('logbookEmptyDescription') }}</EmptyDescription>
        </EmptyHeader>
      </Empty>
    </div>
    <div v-else role="feed" data-slot="logbook-feed" :aria-label="props.label ?? t('logbook')" class="flex flex-col" @keydown="onFeedKeydown">
      <template v-for="(group, g) in groups" :key="g">
        <article
          v-for="({ entry, index }, i) in group.items"
          :key="entry.id"
          tabindex="0"
          data-slot="logbook-entry"
          :aria-posinset="index + 1"
          :aria-setsize="props.entries.length"
          :aria-label="[entry.author, when(entry).text].filter(Boolean).join(', ')"
          :class="logbookEntryVariants()"
        >
          <!-- A feed may only own articles, so the heading of a group sits inside its first entry. -->
          <h3 v-if="i === 0 && group.label !== undefined" data-slot="logbook-group" class="mt-2 text-xs font-medium text-muted-foreground">
            {{ group.label }}
          </h3>
          <slot name="entry" :entry="entry" :index="index">
            <header class="flex flex-wrap items-baseline gap-x-2">
              <span v-if="entry.author" data-slot="logbook-author" class="font-medium">{{ entry.author }}</span>
              <time :datetime="when(entry).iso" class="text-xs text-muted-foreground tabular-nums">{{ when(entry).text }}</time>
            </header>
            <p class="break-words whitespace-pre-wrap">
              {{ entry.text }}
            </p>
            <ul v-if="entry.tags?.length" class="flex flex-wrap gap-1">
              <li v-for="tag in entry.tags" :key="tag">
                <Badge variant="secondary">
                  {{ tag }}
                </Badge>
              </li>
            </ul>
          </slot>
        </article>
      </template>
    </div>
    <form v-if="!props.readonly" data-slot="logbook-composer" class="flex flex-col items-end gap-2" @submit.prevent="submit">
      <Textarea
        v-model="draft"
        class="w-full"
        :aria-label="t('logbookCompose')"
        :placeholder="t('logbookCompose')"
        @keydown.ctrl.enter.prevent="submit"
        @keydown.meta.enter.prevent="submit"
      />
      <Button type="submit" :disabled="!draft.trim()">
        {{ t('logbookSubmit') }}
      </Button>
    </form>
  </div>
</template>
