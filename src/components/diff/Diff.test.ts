import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import { Diff, diffText } from '.'

const join = (segments: ReturnType<typeof diffText>, kinds: string[]) => segments.filter(s => kinds.includes(s.kind)).map(s => s.text).join('')

describe('diffText', () => {
  it('reconstructs both texts from the segments', () => {
    const before = 'The quick brown fox jumps.'
    const after = 'The slow brown dog jumps high.'
    const segments = diffText(before, after)
    expect(join(segments, ['equal', 'delete'])).toBe(before)
    expect(join(segments, ['equal', 'insert'])).toBe(after)
  })

  it('marks a replaced word as a deletion followed by an insertion', () => {
    expect(diffText('a b c', 'a x c')).toEqual([
      { kind: 'equal', text: 'a ' },
      { kind: 'delete', text: 'b' },
      { kind: 'insert', text: 'x' },
      { kind: 'equal', text: ' c' },
    ])
  })

  it('compares whole lines', () => {
    const segments = diffText('one\ntwo\nthree', 'one\n2\nthree', 'line')
    expect(segments.map(s => s.kind)).toEqual(['equal', 'delete', 'insert', 'equal'])
    expect(segments[1]!.text).toBe('two\n')
  })

  it('handles empty input', () => {
    expect(diffText('', '')).toEqual([])
    expect(diffText('', 'new')).toEqual([{ kind: 'insert', text: 'new' }])
  })
})

describe('Diff', () => {
  it('renders ins and del with hidden labels and glyphs', () => {
    const w = mount(Diff, { props: { before: 'a b', after: 'a c' } })
    expect(w.get('del').text()).toContain('removed')
    expect(w.get('del').text()).toContain('b')
    expect(w.get('ins').text()).toContain('added')
    expect(w.get('ins [aria-hidden="true"]').text()).toBe('+')
    expect(w.attributes('role')).toBe('group')
  })

  it('shows two columns in split mode, each with only its own changes', () => {
    const w = mount(Diff, { props: { before: 'a b', after: 'a c', mode: 'split' } })
    const [left, right] = w.findAll('[data-slot="diff-column"]')
    expect(left!.find('del').exists()).toBe(true)
    expect(left!.find('ins').exists()).toBe(false)
    expect(right!.find('ins').exists()).toBe(true)
    expect(right!.find('del').exists()).toBe(false)
  })

  it('says when nothing changed and follows label overrides', () => {
    const w = mount(Diff, { props: { before: 'same', after: 'same', labels: { noChanges: 'Identical' } } })
    expect(w.get('[data-slot="diff-empty"]').text()).toBe('Identical')
  })
})
