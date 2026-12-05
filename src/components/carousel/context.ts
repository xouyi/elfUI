import type emblaCarouselVue from 'embla-carousel-vue'
import type { EmblaCarouselVueType } from 'embla-carousel-vue'
import type { ComputedRef, InjectionKey, Ref, ShallowRef } from 'vue'
import { inject } from 'vue'

type Unref<T> = T extends Ref<infer U> ? U : T

/** The Embla Carousel API (`scrollTo`, `plugins()`, `on(...)` ...). It is `undefined` until the carousel has initialised. */
export type CarouselApi = NonNullable<EmblaCarouselVueType[1]['value']>
/** Embla options (`loop`, `align`, `slidesToScroll`, `dragFree` ...). See the Embla Carousel docs. */
export type CarouselOptions = Unref<NonNullable<Parameters<typeof emblaCarouselVue>[0]>>
/** Embla plugins such as `embla-carousel-autoplay`. */
export type CarouselPlugin = Unref<NonNullable<Parameters<typeof emblaCarouselVue>[1]>>[number]

export interface CarouselContext {
  /** The Embla API, or `undefined` before the engine is loaded and on the server. */
  api: ShallowRef<CarouselApi | undefined>
  /** Scroll axis. */
  orientation: ComputedRef<'horizontal' | 'vertical'>
  /** Whether the carousel can move backwards (always `true` with `loop`). */
  canScrollPrev: Ref<boolean>
  /** Whether the carousel can move forwards (always `true` with `loop`). */
  canScrollNext: Ref<boolean>
  /** Index of the selected scroll snap. */
  selectedIndex: Ref<number>
  /** Number of scroll snaps (the dots). */
  snapCount: Ref<number>
  /** Slides registered by `ElfCarouselItem`, in document order. */
  slides: Ref<HTMLElement[]>
  /** Frosted-glass navigation buttons and dots. */
  glass: ComputedRef<boolean>
  /** Whether the Autoplay plugin is currently playing (slides then must not be announced as live). */
  autoplaying: Ref<boolean>
  scrollPrev: () => void
  scrollNext: () => void
  scrollTo: (index: number) => void
  /** Called by `ElfCarouselContent` with the viewport element Embla attaches to. */
  setViewport: (el: HTMLElement | undefined) => void
  registerSlide: (el: HTMLElement) => void
  unregisterSlide: (el: HTMLElement) => void
}

export const carouselContextKey: InjectionKey<CarouselContext> = Symbol('elf-carousel')

/** The surrounding `ElfCarousel`: its API, state and actions, for custom controls. Throws outside a carousel. */
export function useCarousel(): CarouselContext {
  const context = inject(carouselContextKey, null)
  if (!context)
    throw new Error('useCarousel() must be used inside <ElfCarousel>.')
  return context
}
