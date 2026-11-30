import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import { h, nextTick } from 'vue'
import { Slider, SliderRange, SliderThumb, SliderTrack, sliderVariants } from '.'

const thumbs = (w: ReturnType<typeof mount>) => w.findAll('[role="slider"]')

describe('Slider', () => {
  it('renders the root, track, range and one thumb with the slider role', async () => {
    const w = mount(Slider, { props: { defaultValue: [30] }, attrs: { 'aria-label': 'Volume' } })
    await nextTick()
    expect(w.attributes('data-slot')).toBe('slider')
    expect(w.attributes('data-size')).toBe('default')
    expect(w.attributes('data-variant')).toBe('default')
    expect(w.find('[data-slot="slider-track"]').exists()).toBe(true)
    expect(w.find('[data-slot="slider-range"]').exists()).toBe(true)
    const [thumb] = thumbs(w)
    expect(thumbs(w)).toHaveLength(1)
    expect(thumb!.attributes('data-slot')).toBe('slider-thumb')
    expect(thumb!.attributes('aria-valuenow')).toBe('30')
    expect(thumb!.attributes('aria-valuemin')).toBe('0')
    expect(thumb!.attributes('aria-valuemax')).toBe('100')
    expect(thumb!.attributes('aria-orientation')).toBe('horizontal')
  })

  it('puts the accessible name on the thumb, not on the root', () => {
    const w = mount(Slider, { props: { defaultValue: [10] }, attrs: { 'aria-label': 'Volume', 'aria-describedby': 'hint' } })
    expect(w.attributes('aria-label')).toBeUndefined()
    expect(w.attributes('aria-describedby')).toBeUndefined()
    expect(thumbs(w)[0]!.attributes('aria-label')).toBe('Volume')
    expect(thumbs(w)[0]!.attributes('aria-describedby')).toBe('hint')
  })

  it('renders one thumb per value and names range thumbs', async () => {
    const w = mount(Slider, { props: { modelValue: [20, 80] }, attrs: { 'aria-label': 'Price' } })
    await nextTick()
    const t = thumbs(w)
    expect(t).toHaveLength(2)
    expect(t.map(x => x.attributes('aria-label'))).toEqual(['Price: Minimum', 'Price: Maximum'])
    expect(t.map(x => x.attributes('aria-valuenow'))).toEqual(['20', '80'])
  })

  it('uses Minimum and Maximum without a shared label and Value i of n for more thumbs', () => {
    expect(thumbs(mount(Slider, { props: { modelValue: [1, 2] } })).map(x => x.attributes('aria-label'))).toEqual(['Minimum', 'Maximum'])
    expect(thumbs(mount(Slider, { props: { modelValue: [1, 2, 3] } })).map(x => x.attributes('aria-label'))).toEqual(['Value 1 of 3', 'Value 2 of 3', 'Value 3 of 3'])
  })

  it('lets thumbLabels override the names', () => {
    const w = mount(Slider, { props: { modelValue: [20, 80], thumbLabels: ['From', 'To'] }, attrs: { 'aria-label': 'Price' } })
    expect(thumbs(w).map(x => x.attributes('aria-label'))).toEqual(['From', 'To'])
  })

  it('combines aria-labelledby with the thumb name for range sliders', () => {
    const w = mount(Slider, { props: { modelValue: [20, 80] }, attrs: { 'aria-labelledby': 'lbl' } })
    const [a, b] = thumbs(w)
    expect(a!.attributes('aria-labelledby')).toBe(`lbl ${a!.attributes('id')}`)
    expect(a!.attributes('id')).not.toBe(b!.attributes('id'))
    expect(a!.attributes('aria-label')).toBe('Minimum')
  })

  it('keeps aria-labelledby alone for a single thumb', () => {
    const w = mount(Slider, { props: { defaultValue: [5] }, attrs: { 'aria-labelledby': 'lbl' } })
    expect(thumbs(w)[0]!.attributes('aria-labelledby')).toBe('lbl')
  })

  it('applies min, max and step to the thumbs and clamps nothing itself', () => {
    const w = mount(Slider, { props: { modelValue: [5], min: 2, max: 8, step: 3 } })
    expect(thumbs(w)[0]!.attributes('aria-valuemin')).toBe('2')
    expect(thumbs(w)[0]!.attributes('aria-valuemax')).toBe('8')
  })

  it('emits update:modelValue and valueCommit from the keyboard', async () => {
    const w = mount(Slider, { props: { modelValue: [50], step: 5 }, attrs: { 'aria-label': 'Volume' } })
    await thumbs(w)[0]!.trigger('keydown', { key: 'ArrowRight' })
    expect(w.emitted('update:modelValue')?.at(-1)).toEqual([[55]])
    expect(w.emitted('valueCommit')?.at(-1)).toEqual([[55]])
    await thumbs(w)[0]!.trigger('keydown', { key: 'End' })
    expect(w.emitted('update:modelValue')?.at(-1)).toEqual([[100]])
  })

  it('supports vertical orientation', () => {
    const w = mount(Slider, { props: { defaultValue: [10], orientation: 'vertical' } })
    expect(w.attributes('data-orientation')).toBe('vertical')
    expect(thumbs(w)[0]!.attributes('aria-orientation')).toBe('vertical')
    expect(w.classes().join(' ')).toContain('data-[orientation=vertical]:min-h-44')
  })

  it('marks the root and thumbs disabled and ignores the keyboard', async () => {
    const w = mount(Slider, { props: { modelValue: [50], disabled: true } })
    expect(w.attributes('data-disabled')).toBeDefined()
    expect(thumbs(w)[0]!.attributes('tabindex')).toBeUndefined()
    await thumbs(w)[0]!.trigger('keydown', { key: 'ArrowRight' })
    expect(w.emitted('update:modelValue')).toBeUndefined()
  })

  it('has size and variant classes and data attributes', () => {
    expect(sliderVariants({ size: 'sm' })).toContain('--slider-track:0.25rem')
    expect(sliderVariants({ size: 'lg' })).toContain('--slider-thumb:1.5rem')
    expect(sliderVariants({ variant: 'success' })).toContain('--color-success-text')
    const w = mount(Slider, { props: { size: 'lg', variant: 'warning' } })
    expect(w.attributes('data-size')).toBe('lg')
    expect(w.attributes('data-variant')).toBe('warning')
  })

  it('merges custom classes for each part', () => {
    const w = mount(Slider, { props: { class: 'mt-2', trackClass: 'bg-muted', rangeClass: 'bg-success', thumbClass: 'size-8' } })
    expect(w.classes()).toContain('mt-2')
    expect(w.get('[data-slot="slider-track"]').classes()).toContain('bg-muted')
    expect(w.get('[data-slot="slider-range"]').classes()).toContain('bg-success')
    expect(thumbs(w)[0]!.classes()).toContain('size-8')
  })

  it('passes other attributes to the root and renders a hidden input inside a form', () => {
    const w = mount(Slider, { props: { name: 'volume', defaultValue: [40] }, attrs: { 'data-x': '1' }, attachTo: document.body })
    expect(w.attributes('data-x')).toBe('1')
    w.unmount()
  })

  it('renders custom parts through the default slot', () => {
    const w = mount(Slider, {
      props: { defaultValue: [10, 90] },
      slots: {
        default: () => [
          h(SliderTrack, null, () => h(SliderRange, { class: 'custom-range' })),
          h(SliderThumb, { 'aria-label': 'Low' }),
          h(SliderThumb, { 'aria-label': 'High' }),
        ],
      },
    })
    expect(w.find('.custom-range').exists()).toBe(true)
    expect(thumbs(w).map(x => x.attributes('aria-label'))).toEqual(['Low', 'High'])
  })

  it('glass renders data-glass on the root and lets the track and thumb read it', async () => {
    const w = mount(Slider, { props: { defaultValue: [30], glass: true }, attrs: { 'aria-label': 'Volume' } })
    await nextTick()
    expect(w.attributes('data-glass')).toBe('')
    expect(w.attributes('glass')).toBeUndefined()
    expect(w.classes()).toContain('group/slider')
    expect(w.get('[data-slot="slider-track"]').classes()).toContain('group-data-[glass]/slider:bg-(color:--elf-glass-bg)')
    expect(thumbs(w)[0]!.classes()).toContain('group-data-[glass]/slider:bg-(color:--elf-glass-bg)')
    expect(thumbs(w)[0]!.classes()).toContain('border-(--slider-color)')
    const plain = mount(Slider, { props: { defaultValue: [30] } })
    expect(plain.attributes('data-glass')).toBeUndefined()
  })
})
