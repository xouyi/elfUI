<script setup lang="ts">
import type { EventTimelineEvent, EventTimelineProps } from './index'
import { computed, watch } from 'vue'
import { useElfLocale } from '../../composables/use-elf-locale'
import { cn } from '../../lib/utils'
import { Slider, SliderRange, SliderThumb, SliderTrack } from '../slider'
import { eventTimelineMarkerVariants } from './index'

const props = withDefaults(defineProps<EventTimelineProps>(), { events: () => [], media: null, zoom: 1 })
/** Current position in seconds. */
const time = defineModel<number>('time', { default: 0 })

const { t } = useElfLocale()

const SHAPES = ['circle', 'diamond', 'square', 'triangle'] as const
const TONES = ['primary', 'success', 'warning', 'destructive'] as const

/** `mm:ss`, or `h:mm:ss` from one hour. */
function format(seconds: number) {
  const total = Math.max(0, Math.floor(Number.isFinite(seconds) ? seconds : 0))
  const pad = (n: number) => String(n).padStart(2, '0')
  const h = Math.floor(total / 3600)
  return h > 0 ? `${h}:${pad(Math.floor(total / 60) % 60)}:${pad(total % 60)}` : `${pad(Math.floor(total / 60))}:${pad(total % 60)}`
}

const sorted = computed(() => [...props.events].sort((a, b) => a.time - b.time))
// Kinds in order of first appearance; the position picks the shape and the tone.
const kinds = computed(() => [...new Set(sorted.value.map(e => e.kind ?? ''))])
const named = computed(() => kinds.value.filter(Boolean))
const look = (kind: string | undefined) => {
  const i = kinds.value.indexOf(kind ?? '')
  return { shape: SHAPES[i % SHAPES.length], tone: TONES[i % TONES.length] }
}
const percent = (seconds: number) => `${props.duration > 0 ? Math.min(100, Math.max(0, (seconds / props.duration) * 100)) : 0}%`
const markerName = (e: EventTimelineEvent) => [e.label, e.kind, format(e.time)].filter(Boolean).join(', ')

// Seeking from the UI writes to the media element; the `timeupdate` that follows is the only way back in, so there is no loop.
function seek(seconds: number) {
  const next = Math.min(props.duration, Math.max(0, seconds))
  time.value = next
  const el = props.media
  if (el)
    el.currentTime = next
}

watch(() => props.media, (el, _old, onCleanup) => {
  if (!el)
    return
  const sync = () => {
    time.value = el.currentTime
  }
  el.addEventListener('timeupdate', sync)
  el.addEventListener('seeked', sync)
  onCleanup(() => {
    el.removeEventListener('timeupdate', sync)
    el.removeEventListener('seeked', sync)
  })
}, { immediate: true })

// Half a second of slack keeps a jump from landing on the marker it just left.
function onKeydown(e: KeyboardEvent) {
  if (e.altKey || e.ctrlKey || e.metaKey || (e.key !== '[' && e.key !== ']'))
    return
  const target = e.key === ']'
    ? sorted.value.find(ev => ev.time > time.value + 0.5)
    : sorted.value.findLast(ev => ev.time < time.value - 0.5)
  if (target) {
    e.preventDefault()
    seek(target.time)
  }
}
</script>

<template>
  <div data-slot="event-timeline" :class="cn('flex w-full flex-col gap-1', props.class)" @keydown="onKeydown">
    <div class="flex justify-between text-xs text-muted-foreground tabular-nums" aria-hidden="true">
      <span data-slot="event-timeline-time">{{ format(time) }}</span>
      <span>{{ format(props.duration) }}</span>
    </div>
    <div data-slot="event-timeline-scroller" class="overflow-x-auto">
      <div class="px-[22px]" :style="{ width: `${Math.max(1, props.zoom) * 100}%` }">
        <Slider
          size="sm"
          class="data-[orientation=horizontal]:min-h-11"
          :model-value="[time]"
          :min="0"
          :max="props.duration"
          :step="1"
          @update:model-value="seek($event?.[0] ?? 0)"
        >
          <SliderTrack>
            <SliderRange />
          </SliderTrack>
          <SliderThumb
            class="size-3 after:-inset-4"
            :aria-label="props.label ?? t('eventTimeline')"
            :aria-valuetext="t('eventTimelineValue', { time: format(time), duration: format(props.duration) })"
          />
        </Slider>
        <div v-if="sorted.length" role="group" :aria-label="t('eventTimelineEvents')" class="relative h-11">
          <button
            v-for="(event, i) in sorted"
            :key="`${i}-${event.time}`"
            type="button"
            data-slot="event-timeline-marker"
            :data-kind="event.kind"
            :title="markerName(event)"
            :aria-label="markerName(event)"
            :style="{ left: percent(event.time) }"
            class="group absolute top-0 grid size-11 -translate-x-1/2 cursor-pointer place-items-center rounded-md outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
            @click="seek(event.time)"
          >
            <span aria-hidden="true" :class="eventTimelineMarkerVariants(look(event.kind))" />
          </button>
        </div>
      </div>
    </div>
    <ul v-if="named.length" data-slot="event-timeline-legend" class="flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted-foreground">
      <li v-for="kind in named" :key="kind" class="flex items-center gap-1.5">
        <span aria-hidden="true" :class="eventTimelineMarkerVariants(look(kind))" />
        {{ kind }}
      </li>
    </ul>
  </div>
</template>
