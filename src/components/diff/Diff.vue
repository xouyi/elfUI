<script setup lang="ts">
import type { DiffKind, DiffProps } from './index'
import { computed } from 'vue'
import { useElfLocale } from '../../composables/use-elf-locale'
import { cn } from '../../lib/utils'
import VisuallyHidden from '../visually-hidden/VisuallyHidden.vue'
import { diffText } from './index'

const props = withDefaults(defineProps<DiffProps>(), {
  mode: 'inline',
  granularity: 'word',
})

const { t } = useElfLocale()

// Keeps an empty line as tall as a line of text.
const NBSP = String.fromCharCode(160)

const segments = computed(() => diffText(props.before, props.after, props.granularity))
const unchanged = computed(() => segments.value.every(segment => segment.kind === 'equal'))

const text = computed(() => ({
  diff: props.labels?.diff ?? t('diff'),
  added: props.labels?.added ?? t('diffAdded'),
  removed: props.labels?.removed ?? t('diffRemoved'),
  before: props.labels?.before ?? t('diffBefore'),
  after: props.labels?.after ?? t('diffAfter'),
  noChanges: props.labels?.noChanges ?? t('diffNoChanges'),
}))

// The `+` and `-` glyphs and the hidden words say what changed; colour only supports them.
const insClass = 'text-success-text underline decoration-1 underline-offset-4 decoration-success-text/60'
const delClass = 'text-destructive-text line-through decoration-destructive-text/60'

interface Column {
  key: string
  heading?: string
  /** Kinds this column shows. The inline column shows all of them. */
  kinds: DiffKind[]
}

const columns = computed<Column[]>(() => props.mode === 'split'
  ? [
      { key: 'before', heading: text.value.before, kinds: ['equal', 'delete'] },
      { key: 'after', heading: text.value.after, kinds: ['equal', 'insert'] },
    ]
  : [{ key: 'inline', kinds: ['equal', 'delete', 'insert'] }])

function visible(column: Column) {
  return segments.value.filter(segment => column.kinds.includes(segment.kind))
}

interface Row {
  kind: DiffKind
  text: string
}

/** Line granularity: one row per line, without the line break. */
function rows(column: Column): Row[] {
  return visible(column).flatMap((segment) => {
    const lines = segment.text.split('\n')
    if (lines[lines.length - 1] === '') lines.pop()
    return lines.map(line => ({ kind: segment.kind, text: line }))
  })
}
</script>

<template>
  <div
    data-slot="diff"
    role="group"
    :aria-label="text.diff"
    :data-mode="props.mode"
    :data-granularity="props.granularity"
    :class="cn('min-w-0 text-sm', props.class)"
  >
    <p v-if="unchanged" data-slot="diff-empty" class="mb-2 text-xs text-muted-foreground">
      {{ text.noChanges }}
    </p>
    <div :class="props.mode === 'split' ? 'grid gap-3 sm:grid-cols-2' : ''">
      <div
        v-for="column in columns"
        :key="column.key"
        data-slot="diff-column"
        data-elf-corner="flat"
        :data-column="column.key"
        :class="cn('min-w-0', props.mode === 'split' && 'rounded-md border border-border p-3')"
      >
        <p v-if="column.heading" data-slot="diff-heading" class="mb-2 text-xs font-medium text-muted-foreground">
          {{ column.heading }}
        </p>

        <div v-if="props.granularity === 'line'" class="font-mono text-[0.8125rem] leading-relaxed">
          <div
            v-for="(row, index) in rows(column)"
            :key="index"
            data-slot="diff-line"
            :data-kind="row.kind"
            :class="cn(
              'grid grid-cols-[1.25rem_minmax(0,1fr)] border-s-2 border-transparent',
              row.kind === 'insert' && 'border-success',
              row.kind === 'delete' && 'border-destructive',
            )"
          >
            <span aria-hidden="true" class="select-none text-center">{{ row.kind === 'insert' ? '+' : row.kind === 'delete' ? '−' : '' }}</span>
            <ins v-if="row.kind === 'insert'" :class="cn('break-words whitespace-pre-wrap', insClass)"><VisuallyHidden>{{ text.added }}: </VisuallyHidden>{{ row.text || NBSP }}</ins>
            <del v-else-if="row.kind === 'delete'" :class="cn('break-words whitespace-pre-wrap', delClass)"><VisuallyHidden>{{ text.removed }}: </VisuallyHidden>{{ row.text || NBSP }}</del>
            <span v-else class="break-words whitespace-pre-wrap">{{ row.text || NBSP }}</span>
          </div>
        </div>

        <p v-else class="leading-relaxed break-words whitespace-pre-wrap">
          <template v-for="(segment, index) in visible(column)" :key="index">
            <ins v-if="segment.kind === 'insert'" data-slot="diff-ins" :class="insClass"><VisuallyHidden>{{ text.added }}: </VisuallyHidden><span aria-hidden="true">+</span>{{ segment.text }}</ins>
            <del v-else-if="segment.kind === 'delete'" data-slot="diff-del" :class="delClass"><VisuallyHidden>{{ text.removed }}: </VisuallyHidden><span aria-hidden="true">{{ '−' }}</span>{{ segment.text }}</del>
            <template v-else>{{ segment.text }}</template>
          </template>
        </p>
      </div>
    </div>
  </div>
</template>
