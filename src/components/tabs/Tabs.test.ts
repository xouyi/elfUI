import { flushPromises, mount } from '@vue/test-utils'
import { afterEach, describe, expect, it } from 'vitest'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '.'

const Harness = {
  components: { Tabs, TabsContent, TabsList, TabsTrigger },
  template: `
    <Tabs default-value="a">
      <TabsList aria-label="Sections">
        <TabsTrigger value="a">A</TabsTrigger>
        <TabsTrigger value="b">B</TabsTrigger>
        <TabsTrigger value="c">C</TabsTrigger>
      </TabsList>
      <TabsContent value="a">Panel A</TabsContent>
      <TabsContent value="b">Panel B</TabsContent>
      <TabsContent value="c">Panel C</TabsContent>
    </Tabs>`,
}

let wrapper: ReturnType<typeof mount> | undefined
afterEach(() => {
  wrapper?.unmount()
  document.body.innerHTML = ''
})

describe('Tabs', () => {
  it('exposes tab roles and selects the default value', async () => {
    wrapper = mount(Harness, { attachTo: document.body })
    await flushPromises()
    expect(wrapper.get('[role="tablist"]').attributes('aria-label')).toBe('Sections')
    const tabs = wrapper.findAll('[role="tab"]')
    expect(tabs).toHaveLength(3)
    expect(tabs[0]!.attributes('aria-selected')).toBe('true')
    expect(tabs[1]!.attributes('aria-selected')).toBe('false')
    expect(tabs[0]!.attributes('aria-controls')).toBe(wrapper.get('[role="tabpanel"][data-state="active"]').attributes('id'))
    expect(wrapper.get('[role="tabpanel"][data-state="active"]').text()).toBe('Panel A')
  })

  it('switches panel on click', async () => {
    wrapper = mount(Harness, { attachTo: document.body })
    await flushPromises()
    await wrapper.findAll('[role="tab"]')[1]!.trigger('mousedown', { button: 0, ctrlKey: false })
    await flushPromises()
    expect(wrapper.get('[role="tabpanel"][data-state="active"]').text()).toBe('Panel B')
  })

  it('moves focus and selection with arrow keys, Home and End', async () => {
    wrapper = mount(Harness, { attachTo: document.body })
    await flushPromises()
    const tabs = () => wrapper!.findAll('[role="tab"]')
    ;(tabs()[0]!.element as HTMLElement).focus()
    await tabs()[0]!.trigger('keydown', { key: 'ArrowRight' })
    await flushPromises()
    expect(document.activeElement).toBe(tabs()[1]!.element)
    expect(tabs()[1]!.attributes('aria-selected')).toBe('true')
    await tabs()[1]!.trigger('keydown', { key: 'End' })
    await flushPromises()
    expect(document.activeElement).toBe(tabs()[2]!.element)
    await tabs()[2]!.trigger('keydown', { key: 'Home' })
    await flushPromises()
    expect(document.activeElement).toBe(tabs()[0]!.element)
    expect(wrapper.get('[role="tabpanel"][data-state="active"]').text()).toBe('Panel A')
  })

  it('TabsList glass renders data-glass, merges the glass classes and does not leak', () => {
    const Glass = {
      components: { Tabs, TabsList, TabsTrigger },
      template: '<Tabs default-value="a"><TabsList glass class="mt-2"><TabsTrigger value="a">A</TabsTrigger></TabsList></Tabs>',
    }
    const w = mount(Glass)
    const list = w.get('[data-slot="tabs-list"]')
    expect(list.attributes('data-glass')).toBe('')
    expect(list.attributes('glass')).toBeUndefined()
    for (const cls of ['bg-(color:--elf-glass-bg)', 'border-(color:--elf-glass-border)', 'shadow-(--elf-glass-highlight)', 'backdrop-blur-(--elf-glass-blur)'])
      expect(list.classes(), cls).toContain(cls)
    expect(list.classes()).not.toContain('bg-muted')
    expect(list.classes()).toContain('mt-2')
    const opaque = mount({ components: { Tabs, TabsList }, template: '<Tabs default-value="a"><TabsList /></Tabs>' })
    expect(opaque.get('[data-slot="tabs-list"]').attributes('data-glass')).toBeUndefined()
  })
})
