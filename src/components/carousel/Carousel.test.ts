import { flushPromises, mount } from '@vue/test-utils'
import { afterEach, describe, expect, it } from 'vitest'
import { defineComponent, h } from 'vue'
import { ConfigProvider } from '../config-provider'
import { Carousel, CarouselContent, CarouselDots, CarouselItem, CarouselNext, CarouselPrevious, useCarousel } from '.'

let wrapper: ReturnType<typeof mount> | undefined

function carousel(props: Record<string, unknown> = {}) {
  wrapper = mount(Carousel, {
    props,
    slots: {
      default: () => [
        h(CarouselContent, null, () => ['A', 'B', 'C'].map(name => h(CarouselItem, { key: name }, () => name))),
        h(CarouselPrevious),
        h(CarouselNext),
        h(CarouselDots),
      ],
    },
    attachTo: document.body,
  })
  return wrapper
}

afterEach(() => {
  wrapper?.unmount()
  wrapper = undefined
  document.body.innerHTML = ''
})

describe('Carousel', () => {
  it('is a labelled carousel region with numbered slide groups', async () => {
    const w = carousel()
    await flushPromises()
    const root = w.get('[data-slot="carousel"]')
    expect(root.attributes('role')).toBe('region')
    expect(root.attributes('aria-roledescription')).toBe('carousel')
    expect(root.attributes('aria-label')).toBe('Carousel')
    const slides = w.findAll('[data-slot="carousel-item"]')
    expect(slides).toHaveLength(3)
    expect(slides[0]!.attributes('role')).toBe('group')
    expect(slides[0]!.attributes('aria-roledescription')).toBe('slide')
    expect(slides.map(s => s.attributes('aria-label'))).toEqual(['Slide 1 of 3', 'Slide 2 of 3', 'Slide 3 of 3'])
  })

  it('lets label props win and renders orientation', () => {
    const w = carousel({ label: 'Photos', orientation: 'vertical' })
    expect(w.get('[data-slot="carousel"]').attributes('aria-label')).toBe('Photos')
    expect(w.get('[data-slot="carousel"]').attributes('data-orientation')).toBe('vertical')
    expect(w.get('[data-slot="carousel-content"]').classes()).toContain('flex-col')
  })

  it('names the buttons from the locale and disables previous at the start', async () => {
    const w = carousel()
    await flushPromises()
    expect(w.get('[data-slot="carousel-previous"]').attributes('aria-label')).toBe('Previous slide')
    expect(w.get('[data-slot="carousel-next"]').attributes('aria-label')).toBe('Next slide')
    expect(w.get('[data-slot="carousel-previous"]').attributes('disabled')).toBeDefined()
  })

  it('speaks Turkish inside a ConfigProvider', async () => {
    wrapper = mount(ConfigProvider, {
      props: { locale: 'tr' },
      slots: { default: () => h(Carousel, null, () => [h(CarouselContent, null, () => h(CarouselItem, null, () => 'A')), h(CarouselPrevious)]) },
      attachTo: document.body,
    })
    await flushPromises()
    expect(wrapper.get('[data-slot="carousel"]').attributes('aria-label')).toBe('Karusel')
    expect(wrapper.get('[data-slot="carousel-previous"]').attributes('aria-label')).toBe('Önceki slayt')
    expect(wrapper.get('[data-slot="carousel-item"]').attributes('aria-label')).toBe('Slayt 1 / 1')
  })

  it('passes glass to the buttons', () => {
    const w = carousel({ glass: true })
    expect(w.get('[data-slot="carousel-next"]').attributes('data-glass')).toBeDefined()
  })

  it('throws a clear error when a part is used outside a carousel', () => {
    const Broken = defineComponent({ setup() { useCarousel() }, render: () => null })
    expect(() => mount(Broken)).toThrow(/ElfCarousel/)
  })
})
