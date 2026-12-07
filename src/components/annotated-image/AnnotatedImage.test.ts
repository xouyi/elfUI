import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import { AnnotatedImage, clampPercent, nextAnnotationIndex } from '.'

const annotations = [
  { x: 10, y: 20, title: 'Motor', body: 'Drives the wheels.' },
  { x: 60, y: 140, title: 'Battery', body: 'Sits low.' },
  { x: 90, y: -5, title: 'Wheel' },
]

function mountImage(props: Record<string, unknown> = {}) {
  return mount(AnnotatedImage, { props: { annotations, src: '/x.png', alt: 'Robot', ...props }, attachTo: document.body })
}

describe('AnnotatedImage', () => {
  it('places numbered marker buttons in percentages, clamped to the image', () => {
    const w = mountImage()
    const markers = w.findAll('[data-slot="annotated-image-marker"]')
    expect(markers).toHaveLength(3)
    expect(markers[0]!.attributes('style')).toContain('left: 10%')
    expect(markers[1]!.attributes('style')).toContain('top: 100%')
    expect(markers[2]!.attributes('style')).toContain('top: 0%')
    expect(markers[0]!.text()).toContain('1')
    expect(markers[0]!.text()).toContain('Motor')
    w.unmount()
  })

  it('lists every note as the accessible source and describes each marker by it', () => {
    const w = mountImage()
    const notes = w.findAll('[data-slot="annotated-image-note"]')
    expect(notes).toHaveLength(3)
    expect(notes[0]!.text()).toContain('Drives the wheels.')
    const marker = w.get('[data-slot="annotated-image-marker"]')
    expect(marker.attributes('aria-describedby')).toBe(notes[0]!.attributes('id'))
    expect(w.get('img').attributes('alt')).toBe('Robot')
    w.unmount()
  })

  it('uses a roving tab stop and moves focus with the arrow keys', async () => {
    const w = mountImage()
    const markers = w.findAll<HTMLButtonElement>('[data-slot="annotated-image-marker"]')
    expect(markers.map(m => m.attributes('tabindex'))).toEqual(['0', '-1', '-1'])
    await markers[0]!.trigger('keydown', { key: 'ArrowRight' })
    await w.vm.$nextTick()
    expect(document.activeElement).toBe(markers[1]!.element)
    await markers[1]!.trigger('keydown', { key: 'End' })
    await w.vm.$nextTick()
    expect(document.activeElement).toBe(markers[2]!.element)
    w.unmount()
  })

  it('marks the active note in the list', () => {
    const w = mountImage({ active: 1 })
    const notes = w.findAll('[data-slot="annotated-image-note"]')
    expect(notes[1]!.attributes('data-active')).toBe('')
    expect(notes[1]!.attributes('aria-current')).toBe('true')
    expect(notes[0]!.attributes('data-active')).toBeUndefined()
    w.unmount()
  })

  it('computes keyboard targets and clamps coordinates', () => {
    expect(nextAnnotationIndex('ArrowLeft', 0, 3)).toBe(2)
    expect(nextAnnotationIndex('ArrowDown', 2, 3)).toBe(0)
    expect(nextAnnotationIndex('Home', 2, 3)).toBe(0)
    expect(nextAnnotationIndex('a', 0, 3)).toBeUndefined()
    expect(nextAnnotationIndex('End', 0, 0)).toBeUndefined()
    expect(clampPercent(Number.NaN)).toBe(0)
    expect(clampPercent(120)).toBe(100)
  })
})
