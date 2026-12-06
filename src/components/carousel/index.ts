import type { HTMLAttributes } from 'vue'
import type { ButtonProps } from '../button'
import type { CarouselOptions, CarouselPlugin } from './context'

export { default as Carousel } from './Carousel.vue'
export { default as CarouselContent } from './CarouselContent.vue'
export { default as CarouselDots } from './CarouselDots.vue'
export { default as CarouselItem } from './CarouselItem.vue'
export { default as CarouselNext } from './CarouselNext.vue'
export { default as CarouselPrevious } from './CarouselPrevious.vue'
export { carouselContextKey, useCarousel } from './context'
export type { CarouselApi, CarouselContext, CarouselOptions, CarouselPlugin } from './context'

export interface CarouselProps {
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
}

export interface CarouselContentProps {
  /** Classes for the slide track. Use them for the gap (`-ml-4` with `pl-4` on items) and, in a vertical carousel, the height (`h-72`). */
  class?: HTMLAttributes['class']
  /** Classes for the clipping viewport element. */
  viewportClass?: HTMLAttributes['class']
}

export interface CarouselDotsProps {
  /** Extra classes, merged with the base classes through `cn()`. */
  class?: HTMLAttributes['class']
}

export interface CarouselItemProps {
  /** Accessible name of the slide. Defaults to the locale message `slideOf` ("Slide 2 of 5"). */
  label?: string
  /** Extra classes, merged with the base classes through `cn()`. Set the width with `basis-*` (`basis-1/3`, `md:basis-1/2`). */
  class?: HTMLAttributes['class']
}

export interface CarouselNextProps {
  /** Accessible name. Defaults to the locale message `nextSlide`. */
  label?: string
  /** Button style. */
  variant?: ButtonProps['variant']
  /** Button size. */
  size?: ButtonProps['size']
  /** Extra classes, merged with the base classes through `cn()`. */
  class?: HTMLAttributes['class']
}

export interface CarouselPreviousProps {
  /** Accessible name. Defaults to the locale message `previousSlide`. */
  label?: string
  /** Button style. */
  variant?: ButtonProps['variant']
  /** Button size. */
  size?: ButtonProps['size']
  /** Extra classes, merged with the base classes through `cn()`. */
  class?: HTMLAttributes['class']
}
