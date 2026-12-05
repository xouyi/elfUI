import type { PropType } from 'vue'
import type { CarouselApi, CarouselOptions, CarouselPlugin } from './context'
import emblaCarouselVue from 'embla-carousel-vue'
import { computed, defineComponent, watch } from 'vue'

/**
 * Renderless component that owns the Embla instance. It lives in its own module and `ElfCarousel` loads it with a dynamic
 * `import()`, so apps that never render a carousel do not need `embla-carousel-vue` at all.
 */
export default defineComponent({
  name: 'ElfCarouselEngine',
  props: {
    viewport: { type: Object as PropType<HTMLElement>, required: true },
    options: { type: Object as PropType<CarouselOptions>, default: () => ({}) },
    plugins: { type: Array as PropType<CarouselPlugin[]>, default: () => [] },
  },
  emits: {
    init: (_api: CarouselApi | undefined) => true,
  },
  setup(props, { emit }) {
    // Refs make Embla re-initialise when the options or plugins change.
    const [node, api] = emblaCarouselVue(computed(() => props.options), computed(() => props.plugins))
    // The viewport already exists: assign it before the composable's own onMounted runs.
    node.value = props.viewport
    watch(api, value => emit('init', value), { immediate: true })
    return () => null
  },
})
