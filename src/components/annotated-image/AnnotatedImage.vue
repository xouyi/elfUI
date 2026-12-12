<script setup lang="ts">
import type { AnnotatedImageAnnotation, AnnotatedImageProps } from './index'
import { useMediaQuery, useVModel } from '@vueuse/core'
import { computed, nextTick, ref, useId } from 'vue'
import { useElfLocale } from '../../composables/use-elf-locale'
import { cn } from '../../lib/utils'
import { AspectRatio } from '../aspect-ratio'
import { Popover, PopoverContent, PopoverTrigger } from '../popover'
import VisuallyHidden from '../visually-hidden/VisuallyHidden.vue'
import { clampPercent, nextAnnotationIndex } from './index'

const props = withDefaults(defineProps<AnnotatedImageProps>(), {
  active: undefined,
  ratio: 16 / 9,
})
const emit = defineEmits<{
  'update:active': [value: number | null]
}>()

defineSlots<{
  /** The visual, for example an inline SVG. Used instead of `src`. */
  default?: () => unknown
  /** A caption under the figure. */
  caption?: () => unknown
  /** Replaces the text of one note in the list and in the popover. */
  note?: (props: { annotation: AnnotatedImageAnnotation, index: number }) => unknown
}>()

const { t } = useElfLocale()
const uid = useId()
const active = useVModel(props, 'active', emit, { passive: true, defaultValue: null })

// Below `sm` there is no room for a popover over the image: the note list is the only place the note is shown.
const popoverFits = useMediaQuery('(min-width: 40rem)')

const groupLabel = computed(() => props.label ?? t('annotatedImageNotes'))
const markerRefs = ref<HTMLElement[]>([])
const focusIndex = ref(0)
const tabbable = computed(() => Math.min(Math.max(active.value ?? focusIndex.value, 0), Math.max(props.annotations.length - 1, 0)))

function noteId(index: number) {
  return `${uid}-note-${index}`
}

function setOpen(index: number, open: boolean) {
  // Without room for a popover the trigger still reports "open"; treat it as a toggle of the highlighted note.
  if (!popoverFits.value) {
    if (open) toggle(index)
  }
  else if (open) {
    active.value = index
  }
  else if (active.value === index) {
    active.value = null
  }
}

function toggle(index: number) {
  active.value = active.value === index ? null : index
}

function onKeydown(event: KeyboardEvent, index: number) {
  const target = nextAnnotationIndex(event.key, index, props.annotations.length)
  if (target === undefined) return
  event.preventDefault()
  focusIndex.value = target
  // A note that is open follows the focus, so the arrows browse the notes.
  if (active.value !== null) active.value = target
  void nextTick(() => markerRefs.value[target]?.focus())
}
</script>

<template>
  <figure
    data-slot="annotated-image"
    :class="cn('grid gap-4 md:grid-cols-[minmax(0,1fr)_14rem] md:items-start', props.class)"
  >
    <div class="grid min-w-0 gap-2">
      <AspectRatio :ratio="props.ratio" data-slot="annotated-image-frame" class="overflow-visible rounded-md border">
        <img v-if="props.src" :src="props.src" :alt="props.alt ?? ''" class="size-full object-contain">
        <slot v-else />
        <div role="group" :aria-label="groupLabel" data-slot="annotated-image-markers" class="absolute inset-0">
          <Popover
            v-for="(annotation, index) in props.annotations"
            :key="index"
            :open="popoverFits && active === index"
            @update:open="(open: boolean) => setOpen(index, open)"
          >
            <PopoverTrigger as-child>
              <button
                :ref="(el) => { if (el) markerRefs[index] = el as HTMLElement }"
                type="button"
                data-slot="annotated-image-marker"
                :data-active="active === index ? '' : undefined"
                :aria-describedby="noteId(index)"
                :aria-haspopup="popoverFits ? 'dialog' : 'false'"
                :tabindex="tabbable === index ? 0 : -1"
                class="absolute flex size-7 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-(--elf-radius-pill) border-2 border-background bg-primary text-xs font-semibold text-primary-foreground tabular-nums shadow-sm transition-transform hover:scale-110 focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none data-active:ring-3 data-active:ring-ring motion-reduce:transition-none motion-reduce:hover:scale-100 forced-colors:border-[CanvasText]"
                :style="{ left: `${clampPercent(annotation.x)}%`, top: `${clampPercent(annotation.y)}%` }"
                @focus="focusIndex = index"
                @keydown="onKeydown($event, index)"
              >
                <span aria-hidden="true">{{ index + 1 }}</span>
                <VisuallyHidden>{{ annotation.title }}</VisuallyHidden>
              </button>
            </PopoverTrigger>
            <PopoverContent
              data-slot="annotated-image-popover"
              class="w-64 text-sm"
              :aria-label="annotation.title"
              @open-auto-focus.prevent
              @close-auto-focus.prevent
            >
              <p class="font-medium">
                {{ index + 1 }}. {{ annotation.title }}
              </p>
              <div v-if="annotation.body || $slots.note" class="mt-1 text-muted-foreground">
                <slot name="note" :annotation="annotation" :index="index">
                  {{ annotation.body }}
                </slot>
              </div>
            </PopoverContent>
          </Popover>
        </div>
      </AspectRatio>
      <figcaption v-if="$slots.caption" data-slot="annotated-image-caption" class="text-sm text-muted-foreground">
        <slot name="caption" />
      </figcaption>
    </div>
    <ol :aria-label="groupLabel" data-slot="annotated-image-notes" class="grid gap-2 text-sm">
      <li
        v-for="(annotation, index) in props.annotations"
        :id="noteId(index)"
        :key="index"
        data-slot="annotated-image-note"
        :data-active="active === index ? '' : undefined"
        :aria-current="active === index ? 'true' : undefined"
        class="flex gap-2 rounded-md border border-transparent p-2 data-active:border-border data-active:bg-accent data-active:text-accent-foreground"
      >
        <span
          aria-hidden="true"
          class="flex size-6 shrink-0 items-center justify-center rounded-(--elf-radius-pill) bg-primary text-xs font-semibold text-primary-foreground tabular-nums"
        >{{ index + 1 }}</span>
        <div class="min-w-0">
          <p class="font-medium">
            {{ annotation.title }}
          </p>
          <div v-if="annotation.body || $slots.note" class="text-muted-foreground">
            <slot name="note" :annotation="annotation" :index="index">
              {{ annotation.body }}
            </slot>
          </div>
        </div>
      </li>
    </ol>
  </figure>
</template>
