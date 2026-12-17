import { mount } from '@vue/test-utils'
import { describe, expect, it, vi } from 'vitest'
import { nextTick } from 'vue'
import { EventTimeline } from '.'

const events = [
  { time: 120, label: 'Worked example', kind: 'Chapter' },
  { time: 0, label: 'Overview', kind: 'Chapter' },
  { time: 300, label: 'Question', kind: 'Question' },
]

function fakeMedia(currentTime = 0) {
  const media = new EventTarget() as unknown as HTMLMediaElement
  media.currentTime = currentTime
  return media
}
const markers = (w: ReturnType<typeof mount>) => w.findAll('[data-slot="event-timeline-marker"]')

describe('EventTimeline', () => {
  it('renders a slider with a time value text and works without media', async () => {
    const w = mount(EventTimeline, { props: { duration: 3725, time: 65, events } })
    await nextTick()
    const thumb = w.get('[role="slider"]')
    expect(thumb.attributes('aria-valuenow')).toBe('65')
    expect(thumb.attributes('aria-valuemax')).toBe('3725')
    expect(thumb.attributes('aria-valuetext')).toBe('01:05 of 1:02:05')
    expect(thumb.attributes('aria-label')).toBe('Playback position')
    expect(w.get('[data-slot="event-timeline-time"]').text()).toBe('01:05')
  })

  it('uses a custom label and an empty track without events', () => {
    const w = mount(EventTimeline, { props: { duration: 60, label: 'Lecture position' } })
    expect(w.get('[role="slider"]').attributes('aria-label')).toBe('Lecture position')
    expect(markers(w)).toHaveLength(0)
    expect(w.find('[role="group"]').exists()).toBe(false)
  })

  it('renders markers as buttons in time order with label, kind and time in the name', () => {
    const w = mount(EventTimeline, { props: { duration: 600, events } })
    const names = markers(w).map(m => m.attributes('aria-label'))
    expect(names).toEqual(['Overview, Chapter, 00:00', 'Worked example, Chapter, 02:00', 'Question, Question, 05:00'])
    expect(markers(w).every(m => m.element.tagName === 'BUTTON' && m.attributes('type') === 'button')).toBe(true)
    expect(markers(w)[1]!.attributes('style')).toContain('left: 20%')
  })

  it('names a marker without a kind by label and time only', () => {
    const w = mount(EventTimeline, { props: { duration: 100, events: [{ time: 5, label: 'Start' }] } })
    expect(markers(w)[0]!.attributes('aria-label')).toBe('Start, 00:05')
    expect(w.find('[data-slot="event-timeline-legend"]').exists()).toBe(false)
  })

  it('gives each kind its own shape and lists the kinds in a legend', () => {
    const w = mount(EventTimeline, { props: { duration: 600, events } })
    const shapes = markers(w).map(m => m.get('span').classes().join(' '))
    expect(shapes[0]).toBe(shapes[1])
    expect(shapes[2]).not.toBe(shapes[1])
    expect(shapes[2]).toContain('rotate-45')
    expect(w.get('[data-slot="event-timeline-legend"]').text()).toBe('Chapter Question')
  })

  it('seeks and emits update:time when a marker is clicked', async () => {
    const w = mount(EventTimeline, { props: { duration: 600, events } })
    await markers(w)[2]!.trigger('click')
    expect(w.emitted('update:time')!.at(-1)).toEqual([300])
  })

  it('moves with the arrow keys of the slider', async () => {
    const w = mount(EventTimeline, { props: { duration: 600, time: 10, 'onUpdate:time': (v: number) => w.setProps({ time: v }) } })
    await w.get('[role="slider"]').trigger('keydown', { key: 'ArrowRight' })
    expect(w.emitted('update:time')!.at(-1)).toEqual([11])
  })

  it('jumps to the next and previous event with ] and [', async () => {
    const w = mount(EventTimeline, { props: { duration: 600, time: 100, events, 'onUpdate:time': (v: number) => w.setProps({ time: v }) } })
    const root = w.get('[data-slot="event-timeline"]')
    await root.trigger('keydown', { key: ']' })
    expect(w.emitted('update:time')!.at(-1)).toEqual([120])
    await root.trigger('keydown', { key: ']' })
    expect(w.emitted('update:time')!.at(-1)).toEqual([300])
    await root.trigger('keydown', { key: ']' })
    expect(w.emitted('update:time')).toHaveLength(2)
    await root.trigger('keydown', { key: '[' })
    expect(w.emitted('update:time')!.at(-1)).toEqual([120])
    await root.trigger('keydown', { key: '[' })
    await root.trigger('keydown', { key: '[' })
    expect(w.emitted('update:time')!.at(-1)).toEqual([0])
  })

  it('follows the media element and writes currentTime back', async () => {
    const media = fakeMedia()
    const w = mount(EventTimeline, { props: { duration: 600, events, media } })
    media.currentTime = 42
    media.dispatchEvent(new Event('timeupdate'))
    await nextTick()
    expect(w.emitted('update:time')!.at(-1)).toEqual([42])
    await markers(w)[2]!.trigger('click')
    expect(media.currentTime).toBe(300)
  })

  it('removes the media listeners on unmount and when the media changes', async () => {
    const first = fakeMedia()
    const second = fakeMedia()
    const remove = vi.spyOn(first, 'removeEventListener')
    const w = mount(EventTimeline, { props: { duration: 600, media: first } })
    await w.setProps({ media: second })
    expect(remove).toHaveBeenCalledWith('timeupdate', expect.any(Function))
    first.currentTime = 99
    first.dispatchEvent(new Event('timeupdate'))
    expect(w.emitted('update:time')).toBeUndefined()
    const removeSecond = vi.spyOn(second, 'removeEventListener')
    w.unmount()
    expect(removeSecond).toHaveBeenCalledWith('timeupdate', expect.any(Function))
  })

  it('scales the track with zoom inside a scroller', () => {
    const w = mount(EventTimeline, { props: { duration: 600, zoom: 3 } })
    const track = w.get('[data-slot="event-timeline-scroller"]').get('div')
    expect(track.attributes('style')).toContain('width: 300%')
    expect(mount(EventTimeline, { props: { duration: 600, zoom: 0.2 } }).get('[data-slot="event-timeline-scroller"] > div').attributes('style')).toContain('width: 100%')
  })

  it('merges a custom class', () => {
    expect(mount(EventTimeline, { props: { duration: 10, class: 'max-w-sm' } }).classes()).toContain('max-w-sm')
  })
})
