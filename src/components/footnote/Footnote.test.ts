import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import { Footnote, Notes, References } from '.'

const Harness = {
  components: { Notes, Footnote, References },
  template: `<Notes>
    <p>One<Footnote id="a">Alpha note</Footnote> two<Footnote id="b">Beta note</Footnote> three<Footnote id="a" />.</p>
    <References />
  </Notes>`,
}

describe('Footnote', () => {
  it('numbers references in document order and lists the notes', () => {
    const w = mount(Harness, { attachTo: document.body })
    const refs = w.findAll('[role="doc-noteref"]')
    expect(refs.map(r => r.text().replace('Footnote', '').trim())).toEqual(['1', '2', '1'])
    const items = w.findAll('[data-slot="references-item"]')
    expect(items).toHaveLength(2)
    expect(items[0]!.text()).toContain('Alpha note')
    expect(items[1]!.text()).toContain('Beta note')
    w.unmount()
  })

  it('uses the DPub roles and one back-link per citation', () => {
    const w = mount(Harness)
    expect(w.get('[role="doc-endnotes"]').attributes('aria-labelledby')).toBe(w.get('[data-slot="references-title"]').attributes('id'))
    const backlinks = w.findAll('[role="doc-backlink"]')
    expect(backlinks).toHaveLength(3)
    expect(backlinks[0]!.attributes('aria-label')).toBe('Back to reference 1')
    const href = backlinks[0]!.attributes('href')!.slice(1)
    expect(w.findAll('[role="doc-noteref"]')[0]!.attributes('id')).toBe(href)
  })

  it('returns focus to the reference from the back-link', async () => {
    const w = mount(Harness, { attachTo: document.body })
    await w.get('[role="doc-backlink"]').trigger('click')
    expect(document.activeElement).toBe(w.get('[role="doc-noteref"]').element)
    w.unmount()
  })

  it('renders no references list without footnotes', () => {
    const w = mount({ components: { Notes, References }, template: '<Notes><References /></Notes>' })
    expect(w.find('[role="doc-endnotes"]').exists()).toBe(false)
  })
})
