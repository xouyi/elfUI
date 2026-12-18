import { mount } from '@vue/test-utils'
import { afterEach, describe, expect, it } from 'vitest'
import { h, nextTick } from 'vue'
import { ConfigProvider } from '../config-provider'
import { Rating, ratingVariants } from '.'

let wrapper: ReturnType<typeof mount> | undefined
afterEach(() => {
  wrapper?.unmount()
  wrapper = undefined
})

const stars = (w: ReturnType<typeof mount>) => w.findAll('[role="radio"]')

describe('Rating', () => {
  it('renders a radio group with one named radio per star', async () => {
    wrapper = mount(Rating, { props: { defaultValue: 3 }, attachTo: document.body })
    await nextTick()
    expect(wrapper.attributes('data-slot')).toBe('rating')
    expect(wrapper.attributes('role')).toBe('radiogroup')
    expect(wrapper.attributes('aria-label')).toBe('Rating')
    expect(stars(wrapper)).toHaveLength(5)
    expect(stars(wrapper).map(s => s.attributes('aria-label'))).toEqual(['1 of 5', '2 of 5', '3 of 5', '4 of 5', '5 of 5'])
    expect(stars(wrapper)[2]!.attributes('aria-checked')).toBe('true')
  })

  it('lets an explicit aria-label replace the default name', () => {
    wrapper = mount(Rating, { attrs: { 'aria-label': 'Festival experience' } })
    expect(wrapper.attributes('aria-label')).toBe('Festival experience')
  })

  it('honours max and allowHalf', async () => {
    wrapper = mount(Rating, { props: { max: 3, allowHalf: true }, attachTo: document.body })
    await nextTick()
    expect(stars(wrapper)).toHaveLength(6)
    expect(stars(wrapper).map(s => s.attributes('aria-label'))).toEqual(['0.5 of 3', '1 of 3', '1.5 of 3', '2 of 3', '2.5 of 3', '3 of 3'])
  })

  it('emits update:modelValue when a star is clicked', async () => {
    wrapper = mount(Rating, { props: { modelValue: 1 }, attachTo: document.body })
    await nextTick()
    await stars(wrapper)[3]!.trigger('click')
    expect(wrapper.emitted('update:modelValue')?.[0]).toEqual([4])
  })

  it('fills the stars up to the value', async () => {
    wrapper = mount(Rating, { props: { modelValue: 2 }, attachTo: document.body })
    await nextTick()
    const filled = stars(wrapper).map(s => s.find('svg.fill-current').exists())
    expect(filled).toEqual([true, true, false, false, false])
  })

  it('is disabled without selectable radios', async () => {
    wrapper = mount(Rating, { props: { disabled: true, defaultValue: 2 }, attachTo: document.body })
    await nextTick()
    expect(wrapper.attributes('data-disabled')).toBeDefined()
    expect(stars(wrapper).every(s => s.attributes('disabled') !== undefined || s.attributes('data-disabled') !== undefined)).toBe(true)
  })

  it('renders readonly as an image named with the value and fills fractions', () => {
    wrapper = mount(Rating, { props: { readonly: true, modelValue: 3.5 }, attrs: { 'aria-label': 'Average' } })
    expect(wrapper.attributes('role')).toBe('img')
    expect(wrapper.attributes('aria-label')).toBe('Average: 3.5 of 5')
    expect(wrapper.findAll('[role="radio"]')).toHaveLength(0)
    const fills = wrapper.findAll('[data-slot="rating-item"] > span:nth-child(2)').map(e => (e.element as HTMLElement).style.width)
    expect(fills).toEqual(['100%', '100%', '100%', '50%', '0%'])
  })

  it('uses the locale for names and number formatting', async () => {
    wrapper = mount({
      render: () => h(ConfigProvider, { locale: 'tr' }, () => h(Rating, { readonly: true, modelValue: 3.5 })),
    }, { attachTo: document.body })
    await nextTick()
    expect(wrapper.find('[role="img"]').attributes('aria-label')).toBe('Puan: 5 üzerinden 3,5')
  })

  it('renders the icon slot for both layers and merges classes and sizes', async () => {
    wrapper = mount(Rating, { props: { defaultValue: 1, size: 'lg', class: 'mt-2' }, slots: { icon: ({ active }: { active: boolean }) => h('i', { class: active ? 'on' : 'off' }) }, attachTo: document.body })
    await nextTick()
    expect(wrapper.classes()).toContain('mt-2')
    expect(wrapper.classes()).toContain('[--rating-size:2.25rem]')
    expect(wrapper.findAll('i.off')).toHaveLength(5)
    expect(wrapper.findAll('i.on')).toHaveLength(1)
    expect(ratingVariants({ size: 'sm' })).toContain('1.5rem')
  })
})
