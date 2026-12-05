import { mount } from '@vue/test-utils'
import { afterEach, describe, expect, it } from 'vitest'
import { nextTick } from 'vue'
import { Tree } from '.'

const items = [
  { id: 'src', label: 'src', children: [{ id: 'a', label: 'a.ts' }, { id: 'b', label: 'b.ts', disabled: true }] },
  { id: 'readme', label: 'README' },
]

let wrapper: ReturnType<typeof mount> | undefined
afterEach(() => {
  wrapper?.unmount()
  wrapper = undefined
  document.body.innerHTML = ''
})

function mountTree(props: Record<string, unknown> = {}, slots: Record<string, unknown> = {}) {
  wrapper = mount(Tree, { props: { items, ...props }, attrs: { 'aria-label': 'Files' }, slots: slots as never, attachTo: document.body })
  return wrapper
}
const rows = () => [...document.querySelectorAll<HTMLElement>('[role="treeitem"]')]

describe('Tree', () => {
  it('renders a tree with collapsed roots and the right roles', () => {
    const w = mountTree()
    expect(w.attributes('role')).toBe('tree')
    expect(w.attributes('data-slot')).toBe('tree')
    expect(w.attributes('aria-label')).toBe('Files')
    expect(rows().map(r => r.textContent?.trim())).toEqual(['src', 'README'])
    expect(rows()[0]!.getAttribute('aria-expanded')).toBe('false')
    expect(rows()[1]!.hasAttribute('aria-expanded')).toBe(false)
    expect(rows()[0]!.getAttribute('aria-level')).toBe('1')
  })

  it('renders children of expanded keys with indentation guides and levels', () => {
    mountTree({ defaultExpanded: ['src'] })
    expect(rows().map(r => r.textContent?.trim())).toEqual(['src', 'a.ts', 'b.ts', 'README'])
    expect(rows()[1]!.getAttribute('aria-level')).toBe('2')
    expect(rows()[1]!.querySelectorAll('[data-slot="tree-guide"]')).toHaveLength(1)
    expect(rows()[0]!.querySelectorAll('[data-slot="tree-guide"]')).toHaveLength(0)
    expect(rows()[1]!.getAttribute('aria-setsize')).toBe('2')
  })

  it('toggles a node on click and emits update:expanded', async () => {
    const w = mountTree()
    rows()[0]!.click()
    await nextTick()
    expect(w.emitted('update:expanded')?.at(-1)).toEqual([['src']])
    expect(rows()).toHaveLength(4)
  })

  it('selects one node and emits the node', async () => {
    const w = mountTree({ defaultExpanded: ['src'] })
    rows()[1]!.click()
    await nextTick()
    expect(w.emitted('update:modelValue')?.at(-1)?.[0]).toMatchObject({ id: 'a' })
    expect(rows()[1]!.getAttribute('aria-selected')).toBe('true')
    expect(rows()[1]!.hasAttribute('data-selected')).toBe(true)
    rows()[1]!.click()
    await nextTick()
    expect(rows()[1]!.getAttribute('aria-selected')).toBe('true')
  })

  it('supports multiple selection', async () => {
    const w = mountTree({ multiple: true, defaultExpanded: ['src'] })
    expect(w.attributes('aria-multiselectable')).toBe('true')
    rows()[1]!.click()
    rows()[3]!.click()
    await nextTick()
    expect((w.emitted('update:modelValue')?.at(-1)?.[0] as unknown[]).length).toBe(2)
  })

  it('marks disabled nodes and does not select them', async () => {
    mountTree({ defaultExpanded: ['src'] })
    expect(rows()[2]!.getAttribute('aria-disabled')).toBe('true')
    rows()[2]!.click()
    await nextTick()
    expect(rows()[2]!.getAttribute('aria-selected')).toBe('false')
  })

  it('reads custom getKey, getChildren and getLabel', () => {
    mountTree({
      items: [{ key: 'x', name: 'Root', kids: [{ key: 'y', name: 'Leaf' }] }],
      getKey: (n: Record<string, string>) => n.key,
      getChildren: (n: Record<string, unknown>) => n.kids,
      getLabel: (n: Record<string, string>) => n.name.toUpperCase(),
      defaultExpanded: ['x'],
    })
    expect(rows().map(r => r.textContent?.trim())).toEqual(['ROOT', 'LEAF'])
  })

  it('shows folder and file icons by default and hides them with icons=false', () => {
    mountTree({ defaultExpanded: ['src'] })
    expect(document.querySelectorAll('[data-slot="tree-icon"]')).toHaveLength(4)
    wrapper!.unmount()
    mountTree({ icons: false })
    expect(document.querySelectorAll('[data-slot="tree-icon"]')).toHaveLength(0)
  })

  it('renders the item and icon slots', () => {
    mountTree({ defaultExpanded: ['src'] }, {
      item: '<template #item="{ item }"><b class="custom">{{ item.label }}!</b></template>',
    })
    expect(document.querySelectorAll('.custom')).toHaveLength(4)
  })

  it('adds glass classes and data-glass', () => {
    const w = mountTree({ glass: true, class: 'w-64' })
    expect(w.attributes('data-glass')).toBeDefined()
    expect(w.classes()).toContain('w-64')
    expect(w.classes().join(' ')).toContain('backdrop-blur')
  })
})
