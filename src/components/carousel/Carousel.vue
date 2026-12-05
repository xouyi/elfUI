<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import type { CarouselApi, CarouselOptions, CarouselPlugin } from './context'
import { computed, defineAsyncComponent, onBeforeUnmount, provide, ref, shallowRef, watch } from 'vue'
import { useElfLocale } from '../../composables/use-elf-locale'
import { cn } from '../../lib/utils'
import { carouselContextKey } from './context'

const props = withDefaults(defineProps<{
  /** Embla options: `loop`, `align`, `slidesToScroll`, `dragFree`, `startIndex`, `duration` ... The axis and text direction are set from `orientation` and the locale. */
  opts?: CarouselOptions
  /** Embla plugins, for example `Autoplay()` from `embla-carousel-autoplay`. */
  plugins?: CarouselPlugin[]
  /** Scroll axis. A vertical carousel needs a height on `ElfCarouselContent`. */
  orientation?: 'horizontal' | 'vertical'
  /** Accessible name of the region. Defaults to the locale message `carousel`; name it after its content ("Photos from the event"). */
  label?: string
  /** Frosted-glass previous and next buttons and dots. Use it over imagery. */
  glass?: boolean
  /** Extra classes, merged with the base classes through `cn()`. */
  class?: HTMLAttributes['class']
}>(), {
  orientation: 'horizontal',
  glass: false,
})
const emit = defineEmits<{
  /** Emitted once the Embla API is ready (and again after a re-initialisation of the engine). Use it to control the carousel. */
  (e: 'initApi', api: CarouselApi): void
}>()

// Loaded on demand: `embla-carousel-vue` is an optional peer dependency.
const CarouselEngine = defineAsyncComponent(() => import('./carousel-engine'))

const { t, locale } = useElfLocale()

const viewport = shallowRef<HTMLElement>()
const api = shallowRef<CarouselApi>()
const canScrollPrev = ref(false)
const canScrollNext = ref(false)
const selectedIndex = ref(0)
const snapCount = ref(0)
const autoplaying = ref(false)
const slides = ref<HTMLElement[]>([])

const orientation = computed(() => props.orientation)
const rtl = computed(() => locale.value.dir === 'rtl')

const options = computed<CarouselOptions>(() => ({
  breakpoints: { '(prefers-reduced-motion: reduce)': { duration: 0 } },
  ...props.opts,
  axis: props.orientation === 'vertical' ? 'y' : 'x',
  direction: rtl.value ? 'rtl' : 'ltr',
}))

function sync(instance: CarouselApi) {
  canScrollPrev.value = instance.canScrollPrev()
  canScrollNext.value = instance.canScrollNext()
  selectedIndex.value = instance.selectedScrollSnap()
  snapCount.value = instance.scrollSnapList().length
}

let detach: (() => void) | undefined
function onInit(instance: CarouselApi | undefined) {
  detach?.()
  detach = undefined
  api.value = instance
  if (!instance)
    return
  const update = () => sync(instance)
  const onPlay = () => (autoplaying.value = true)
  const onStop = () => (autoplaying.value = false)
  update()
  autoplaying.value = Boolean((instance.plugins() as Record<string, { isPlaying?: () => boolean } | undefined>).autoplay?.isPlaying?.())
  instance.on('select', update).on('reInit', update).on('init', update).on('autoplay:play' as never, onPlay).on('autoplay:stop' as never, onStop)
  detach = () => {
    instance.off('select', update).off('reInit', update).off('init', update).off('autoplay:play' as never, onPlay).off('autoplay:stop' as never, onStop)
  }
  emit('initApi', instance)
}
onBeforeUnmount(() => detach?.())

function registerSlide(el: HTMLElement) {
  if (slides.value.includes(el))
    return
  slides.value = [...slides.value, el].sort((a, b) => (a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1))
}
function unregisterSlide(el: HTMLElement) {
  slides.value = slides.value.filter(item => item !== el)
}

const scrollPrev = () => api.value?.scrollPrev()
const scrollNext = () => api.value?.scrollNext()
const scrollTo = (index: number) => api.value?.scrollTo(index)

provide(carouselContextKey, {
  api,
  orientation,
  canScrollPrev,
  canScrollNext,
  selectedIndex,
  snapCount,
  slides,
  glass: computed(() => props.glass),
  autoplaying,
  scrollPrev,
  scrollNext,
  scrollTo,
  setViewport: (el) => {
    viewport.value = el
  },
  registerSlide,
  unregisterSlide,
})

// Arrow keys move the carousel while focus is inside it, except in text fields and selects.
function onKeydown(event: KeyboardEvent) {
  if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey)
    return
  const target = event.target as HTMLElement | null
  if (target?.closest('input, textarea, select, [contenteditable=""], [contenteditable="true"]'))
    return
  const vertical = props.orientation === 'vertical'
  const prev = vertical ? 'ArrowUp' : (rtl.value ? 'ArrowRight' : 'ArrowLeft')
  const next = vertical ? 'ArrowDown' : (rtl.value ? 'ArrowLeft' : 'ArrowRight')
  if (event.key === prev) {
    event.preventDefault()
    scrollPrev()
  }
  else if (event.key === next) {
    event.preventDefault()
    scrollNext()
  }
}

// Keep the selection in range when the number of slides changes.
watch(snapCount, (count) => {
  if (count > 0 && selectedIndex.value >= count)
    selectedIndex.value = count - 1
})

defineExpose({ api })
</script>

<template>
  <div
    data-slot="carousel"
    role="region"
    aria-roledescription="carousel"
    :aria-label="props.label ?? t('carousel')"
    :data-orientation="props.orientation"
    :data-glass="props.glass ? '' : undefined"
    :class="cn('relative w-full', props.class)"
    @keydown="onKeydown"
  >
    <slot :api="api" :can-scroll-prev="canScrollPrev" :can-scroll-next="canScrollNext" :selected-index="selectedIndex" />
    <CarouselEngine v-if="viewport" :viewport="viewport" :options="options" :plugins="props.plugins" @init="onInit" />
  </div>
</template>
