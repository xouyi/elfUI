import { mount } from '@vue/test-utils'
import { beforeEach, describe, expect, it } from 'vitest'
import { Notes } from '../footnote'
import { Sidenote } from '.'

describe('Sidenote', () => {
  beforeEach(() => {
    // Below the lg breakpoint, so the note is the inline toggle.
    ;(window as unknown as { happyDOM: { setViewport: (v: { width: number, height: number }) => void } }).happyDOM.setViewport({ width: 600, height: 800 })
  })

  it('ties the marker to the note and toggles it inline', async () => {
    const w = mount(Sidenote, { slots: { default: 'A note' } })
    const button = w.get('button')
    const note = w.get('[role="note"]')
    expect(button.attributes('aria-describedby')).toBe(note.attributes('id'))
    expect(button.attributes('aria-expanded')).toBe('false')
    expect(note.attributes('data-open')).toBe('false')
    await button.trigger('click')
    expect(button.attributes('aria-expanded')).toBe('true')
    expect(note.attributes('data-open')).toBe('true')
  })

  it('keeps the note after the marker in the DOM', () => {
    const w = mount(Sidenote, { slots: { default: 'A note' } })
    const children = [...w.element.children]
    expect(children[0]!.getAttribute('data-slot')).toBe('sidenote-ref')
    expect(children[1]!.getAttribute('data-slot')).toBe('sidenote-note')
  })

  it('numbers notes in document order inside ElfNotes', () => {
    const w = mount({
      components: { Notes, Sidenote },
      template: '<Notes><Sidenote numbered>One</Sidenote><Sidenote numbered>Two</Sidenote></Notes>',
    })
    expect(w.findAll('button').map(b => b.text().replace('Side note', '').trim())).toEqual(['1', '2'])
  })

  it('uses the marker symbol when unnumbered', () => {
    const w = mount(Sidenote, { props: { marker: '†' } })
    expect(w.get('button').text()).toContain('†')
  })
})
