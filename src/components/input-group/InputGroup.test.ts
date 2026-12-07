import { mount } from '@vue/test-utils'
import { afterEach, describe, expect, it } from 'vitest'
import { Input } from '../input'
import { Textarea } from '../textarea'
import { InputGroup, InputGroupAddon, InputGroupButton, InputGroupText } from '.'

let wrapper: ReturnType<typeof mount> | undefined
afterEach(() => {
  wrapper?.unmount()
  wrapper = undefined
  document.body.innerHTML = ''
})

describe('InputGroup', () => {
  it('renders a group around the control with addons in the right order', () => {
    wrapper = mount({
      components: { InputGroup, InputGroupAddon, InputGroupText, Input },
      template: '<InputGroup><InputGroupAddon><InputGroupText>https://</InputGroupText></InputGroupAddon><Input aria-label="Domain" /><InputGroupAddon align="end"><InputGroupText>.com</InputGroupText></InputGroupAddon></InputGroup>',
    }, { attachTo: document.body })
    const group = wrapper.get('[data-slot="input-group"]')
    expect(group.attributes('role')).toBe('group')
    const [start, end] = wrapper.findAll('[data-slot="input-group-addon"]')
    expect(start!.attributes('data-align')).toBe('start')
    expect(start!.classes()).toContain('order-first')
    expect(end!.attributes('data-align')).toBe('end')
    expect(end!.classes()).toContain('order-last')
    expect(wrapper.get('[data-slot="input-group-text"]').element.tagName).toBe('SPAN')
  })

  it('draws one focus ring and one invalid ring on the group, and strips the control', () => {
    wrapper = mount(InputGroup, { slots: { default: '<input aria-label="x">' } })
    const classes = wrapper.classes()
    expect(classes).toContain('has-[input:focus-visible,textarea:focus-visible]:ring-3')
    expect(classes).toContain('has-[input[aria-invalid=true],textarea[aria-invalid=true]]:border-destructive')
    expect(classes).toContain('[&>input]:border-0')
    expect(classes).toContain('[&>input]:focus-visible:ring-0')
  })

  it('focuses the control when the addon is clicked but not when a button inside it is', async () => {
    wrapper = mount({
      components: { InputGroup, InputGroupAddon, InputGroupButton, Input },
      template: '<InputGroup><InputGroupAddon><span id="icon">i</span></InputGroupAddon><Input aria-label="Search" /><InputGroupAddon align="end"><InputGroupButton aria-label="Go">Go</InputGroupButton></InputGroupAddon></InputGroup>',
    }, { attachTo: document.body })
    document.getElementById('icon')!.click()
    expect(document.activeElement).toBe(document.querySelector('input'))
    ;(document.activeElement as HTMLElement).blur()
    document.querySelector<HTMLElement>('[data-slot="input-group-button"]')!.click()
    expect(document.activeElement).not.toBe(document.querySelector('input'))
  })

  it('renders a compact ghost button with a name, button type and size', () => {
    wrapper = mount(InputGroupButton, { props: { size: 'icon-xs' }, attrs: { 'aria-label': 'Copy' }, slots: { default: 'C' } })
    expect(wrapper.element.tagName).toBe('BUTTON')
    expect(wrapper.attributes('type')).toBe('button')
    expect(wrapper.attributes('data-slot')).toBe('input-group-button')
    expect(wrapper.attributes('data-variant')).toBe('ghost')
    expect(wrapper.attributes('data-size')).toBe('icon-xs')
    expect(wrapper.classes()).toContain('size-6')
    expect(wrapper.classes()).not.toContain('h-8')
  })

  it('supports block addons for a textarea', () => {
    wrapper = mount({
      components: { InputGroup, InputGroupAddon, Textarea },
      template: '<InputGroup><Textarea aria-label="Message" /><InputGroupAddon align="block-end">x</InputGroupAddon></InputGroup>',
    })
    const addon = wrapper.get('[data-slot="input-group-addon"]')
    expect(addon.classes()).toContain('w-full')
    expect(wrapper.get('[data-slot="input-group"]').classes()).toContain('has-[>[data-align=block-end]]:flex-col')
  })

  it('is opaque by default and glass swaps the surface without leaking the prop', () => {
    const plain = mount(InputGroup)
    expect(plain.classes()).toContain('bg-field-bg')
    expect(plain.attributes('data-glass')).toBeUndefined()
    const glass = mount(InputGroup, { props: { glass: true, disabled: true } })
    expect(glass.attributes('data-glass')).toBe('')
    expect(glass.attributes('glass')).toBeUndefined()
    expect(glass.attributes('data-disabled')).toBe('')
    expect(glass.classes()).toContain('bg-(color:--elf-glass-bg)')
    expect(glass.classes()).not.toContain('bg-field-bg')
  })

  it('underline turns the group into a bottom rule and strips the inline padding', () => {
    wrapper = mount({
      components: { InputGroup, InputGroupAddon, InputGroupText, Input },
      template: '<InputGroup variant="underline" glass><InputGroupAddon><InputGroupText>@</InputGroupText></InputGroupAddon><Input aria-label="Handle" /></InputGroup>',
    }, { attachTo: document.body })
    const group = wrapper.get('[data-slot="input-group"]')
    expect(group.attributes('data-variant')).toBe('underline')
    expect(group.attributes('data-glass')).toBeUndefined()
    expect(group.classes()).toEqual(expect.arrayContaining(['border-x-0', 'border-t-0', 'bg-transparent', '[&>input]:px-0', '[&>[data-align=start]]:ps-0']))
  })
})
