<script setup lang="ts" generic="T">
import type { RankListProps } from './index'
import { ChevronDown, ChevronsDown, ChevronsUp, ChevronUp, GripVertical } from '@lucide/vue'
import { computed, nextTick, ref, useId } from 'vue'
import { useElfLocale } from '../../composables/use-elf-locale'
import { cn } from '../../lib/utils'
import { Button } from '../button'
import { rankListItemVariants } from './index'

const props = withDefaults(defineProps<RankListProps<T>>(), { disabled: false })
defineSlots<{
  /** Content of one item. */
  item?: (props: { item: T, index: number, position: number, selected: boolean, dragging: boolean }) => unknown
  /** Shown instead of the list when there are no items. */
  empty?: () => unknown
}>()

/** The items in rank order. Dragging and moving emit a new array; the items themselves are not copied. */
const model = defineModel<T[]>({ default: () => [] })

const { t } = useElfLocale()
const uid = useId()
const listEl = ref<HTMLElement>()
const announcement = ref('')

// While a pointer drag runs the list shows a draft; the model changes once, on release.
const draft = ref<T[]>()
const dragKey = ref<unknown>()
const items = computed(() => draft.value ?? model.value)

function keyOf(item: T, index: number): unknown {
  const key = props.itemKey
  if (typeof key === 'function') return key(item)
  if (key) return (item as Record<string, unknown>)[key]
  return typeof item === 'object' && item !== null ? index : item
}
const keys = computed(() => items.value.map(keyOf))

const selectedKey = ref<unknown>()
const selectedIndex = computed(() => keys.value.indexOf(selectedKey.value))
const tabbable = computed(() => Math.max(selectedIndex.value, 0))
const last = computed(() => items.value.length - 1)

const options = () => [...listEl.value?.querySelectorAll<HTMLElement>('[data-slot="rank-list-item"]') ?? []]
const textAt = (index: number) => options()[index]?.querySelector('[data-slot="rank-list-item-label"]')?.textContent?.trim() ?? ''

async function focusAt(index: number) {
  await nextTick()
  options()[index]?.focus()
}

function announce(index: number) {
  announcement.value = t('rankListMoved', { item: textAt(index), position: index + 1, total: items.value.length })
}

function moveTo(from: number, to: number) {
  to = Math.min(last.value, Math.max(0, to))
  if (props.disabled || from < 0 || from === to) return
  const label = textAt(from)
  const next = model.value.slice()
  next.splice(to, 0, ...next.splice(from, 1))
  model.value = next
  announcement.value = t('rankListMoved', { item: label, position: to + 1, total: next.length })
  // A moved node can lose focus, so put it back on the item that moved.
  focusAt(to)
}

function onKeydown(event: KeyboardEvent, index: number) {
  const target = { ArrowUp: index - 1, ArrowDown: index + 1, Home: 0, End: last.value }[event.key]
  if (target === undefined) return
  event.preventDefault()
  if (event.altKey) moveTo(index, target)
  else focusAt(Math.min(last.value, Math.max(0, target)))
}

function onPointerDown(event: PointerEvent, index: number) {
  if (props.disabled || event.button !== 0 || !listEl.value) return
  event.preventDefault()
  // The list captures the pointer: a row that moves in the DOM would lose its own capture.
  listEl.value.setPointerCapture(event.pointerId)
  draft.value = model.value.slice()
  dragKey.value = selectedKey.value = keys.value[index]
  focusAt(index)
}

function onPointerMove(event: PointerEvent) {
  if (!draft.value) return
  const from = keys.value.indexOf(dragKey.value)
  const before = options().filter((row, i) => {
    const box = row.getBoundingClientRect()
    return i !== from && box.top + box.height / 2 < event.clientY
  }).length
  if (before === from) return
  const next = draft.value.slice()
  next.splice(before, 0, ...next.splice(from, 1))
  draft.value = next
}

async function onPointerUp(event: PointerEvent) {
  const next = draft.value
  if (!next) return
  const to = keys.value.indexOf(dragKey.value)
  // pointercancel throws the draft away: the model never changed.
  if (event.type === 'pointerup' && next.some((item, i) => item !== model.value[i])) {
    model.value = next
    await nextTick()
    announce(to)
  }
  draft.value = undefined
  focusAt(to)
}

const actions = computed(() => {
  const i = selectedIndex.value
  const none = props.disabled || i < 0
  return [
    { id: 'top', label: t('rankListMoveTop'), icon: ChevronsUp, to: 0, off: none || i === 0 },
    { id: 'up', label: t('rankListMoveUp'), icon: ChevronUp, to: i - 1, off: none || i === 0 },
    { id: 'down', label: t('rankListMoveDown'), icon: ChevronDown, to: i + 1, off: none || i === last.value },
    { id: 'bottom', label: t('rankListMoveBottom'), icon: ChevronsDown, to: last.value, off: none || i === last.value },
  ]
})
</script>

<template>
  <div data-slot="rank-list" :data-disabled="props.disabled ? '' : undefined" :class="cn('flex w-full flex-col gap-2', props.class)">
    <ul
      v-if="items.length"
      :id="`${uid}-list`"
      ref="listEl"
      role="listbox"
      data-slot="rank-list-list"
      :aria-label="props.label"
      :aria-describedby="`${uid}-hint`"
      :aria-disabled="props.disabled || undefined"
      class="flex flex-col gap-1"
      @pointermove="onPointerMove"
      @pointerup="onPointerUp"
      @pointercancel="onPointerUp"
    >
      <li
        v-for="(item, index) in items"
        :key="String(keys[index])"
        role="option"
        data-slot="rank-list-item"
        :tabindex="index === tabbable ? 0 : -1"
        :aria-selected="index === selectedIndex"
        :data-dragging="keys[index] === dragKey && draft ? '' : undefined"
        :class="rankListItemVariants({ state: index === selectedIndex ? 'selected' : 'idle' })"
        @focus="selectedKey = keys[index]"
        @keydown="onKeydown($event, index)"
      >
        <span
          aria-hidden="true"
          data-slot="rank-list-handle"
          :class="cn('flex min-h-11 w-11 shrink-0 touch-none items-center justify-center self-stretch text-muted-foreground', props.disabled ? 'opacity-50' : 'cursor-grab hover:text-foreground')"
          @pointerdown="onPointerDown($event, index)"
        >
          <GripVertical class="size-4" />
        </span>
        <span class="w-6 shrink-0 text-end text-muted-foreground tabular-nums">{{ index + 1 }}</span>
        <span data-slot="rank-list-item-label" class="min-w-0 flex-1 py-2 ps-2 wrap-anywhere">
          <slot name="item" :item="item" :index="index" :position="index + 1" :selected="index === selectedIndex" :dragging="keys[index] === dragKey && !!draft">
            {{ item }}
          </slot>
        </span>
      </li>
    </ul>
    <div v-else data-slot="rank-list-empty" class="text-sm text-muted-foreground">
      <slot name="empty">
        {{ t('rankListEmpty') }}
      </slot>
    </div>

    <div v-if="items.length" data-slot="rank-list-actions" class="flex gap-1">
      <Button
        v-for="action in actions"
        :key="action.id"
        type="button"
        variant="subtle"
        size="icon"
        :aria-label="action.label"
        :aria-controls="`${uid}-list`"
        :disabled="action.off"
        class="pointer-coarse:size-11"
        @click="moveTo(selectedIndex, action.to)"
      >
        <component :is="action.icon" aria-hidden="true" />
      </Button>
    </div>

    <p :id="`${uid}-hint`" class="sr-only">
      {{ t('rankListHint') }}
    </p>
    <div role="status" aria-live="polite" aria-atomic="true" data-slot="rank-list-status" class="sr-only">
      {{ announcement }}
    </div>
  </div>
</template>
