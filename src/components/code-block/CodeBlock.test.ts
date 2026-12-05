import { flushPromises, mount } from '@vue/test-utils'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { ConfigProvider } from '../config-provider'
import { CodeBlock, CodeBlockTabs, parseLineRanges, plainLines } from '.'

let wrapper: ReturnType<typeof mount> | undefined
afterEach(() => {
  wrapper?.unmount()
  wrapper = undefined
  vi.restoreAllMocks()
  document.body.innerHTML = ''
})

describe('parseLineRanges', () => {
  it('expands numbers and ranges', () => {
    expect([...parseLineRanges([2, '4-6'])].sort()).toEqual([2, 4, 5, 6])
  })
  it('accepts reversed ranges, spaces and a single-number string', () => {
    expect([...parseLineRanges(['6-4', ' 9 ', '1 - 2'])].sort()).toEqual([1, 2, 4, 5, 6, 9])
  })
  it('ignores invalid entries and undefined', () => {
    expect(parseLineRanges(undefined).size).toBe(0)
    expect(parseLineRanges([0, -1, 1.5, 'x', '', '3-'] as Array<number | string>).size).toBe(0)
  })
})

describe('plainLines', () => {
  it('splits lines and drops one trailing newline', () => {
    expect(plainLines('a\nb\n').map(l => l[0]!.content)).toEqual(['a', 'b'])
    expect(plainLines('a\r\n\r\nb').map(l => l[0]!.content)).toEqual(['a', '', 'b'])
  })
})

describe('CodeBlock', () => {
  it('renders escaped plain code line by line before and without highlighting', () => {
    wrapper = mount(CodeBlock, { props: { code: '<b>x</b>\nsecond' }, attachTo: document.body })
    expect(wrapper.attributes('data-slot')).toBe('code-block')
    const lines = wrapper.findAll('[data-slot="code-block-line"]')
    expect(lines).toHaveLength(2)
    expect(lines[0]!.text()).toBe('<b>x</b>')
    expect(wrapper.html()).toContain('&lt;b&gt;x&lt;/b&gt;')
    expect(wrapper.find('b').exists()).toBe(false)
    expect(wrapper.attributes('data-highlighted')).toBeUndefined()
  })

  it('shows the file name and language in a header', () => {
    wrapper = mount(CodeBlock, { props: { code: 'x', filename: 'a.ts', lang: 'ts' } })
    expect(wrapper.get('[data-slot="code-block-header"]').text()).toContain('a.ts')
    expect(wrapper.get('[data-slot="code-block-lang"]').text()).toBe('ts')
  })

  it('marks highlighted lines and numbers lines', () => {
    wrapper = mount(CodeBlock, { props: { code: '1\n2\n3\n4', highlightLines: [2, '4'], lineNumbers: true } })
    const lines = wrapper.findAll('[data-slot="code-block-line"]')
    expect(lines.map(l => l.attributes('data-highlighted') !== undefined)).toEqual([false, true, false, true])
    expect(lines[2]!.attributes('data-line')).toBe('3')
    expect(wrapper.get('pre').attributes('data-line-numbers')).toBe('')
  })

  it('wraps long lines and limits the height', () => {
    wrapper = mount(CodeBlock, { props: { code: 'x', wrap: true, maxHeight: 120 } })
    expect(wrapper.get('pre').classes()).toContain('whitespace-pre-wrap')
    expect(wrapper.get('[data-slot="scroll-area"]').attributes('style')).toContain('max-height: 120px')
  })

  it('copies the code to the clipboard, announces it and emits copy', async () => {
    const writeText = vi.fn().mockResolvedValue(undefined)
    Object.defineProperty(navigator, 'clipboard', { value: { writeText }, configurable: true })
    wrapper = mount(CodeBlock, { props: { code: 'bun add x', filename: 'sh' }, attachTo: document.body })
    const button = wrapper.get('[data-slot="code-block-copy"]')
    expect(button.attributes('aria-label')).toBe('Copy code')
    expect(wrapper.get('[role="status"]').text()).toBe('')
    await button.trigger('click')
    await flushPromises()
    expect(writeText).toHaveBeenCalledWith('bun add x')
    expect(wrapper.get('[role="status"]').text()).toBe('Copied')
    expect(wrapper.emitted('copy')![0]).toEqual(['bun add x'])
  })

  it('falls back to execCommand when the clipboard API fails', async () => {
    Object.defineProperty(navigator, 'clipboard', { value: { writeText: vi.fn().mockRejectedValue(new Error('denied')) }, configurable: true })
    const exec = vi.fn().mockReturnValue(true)
    ;(document as unknown as { execCommand: unknown }).execCommand = exec
    wrapper = mount(CodeBlock, { props: { code: 'x' }, attachTo: document.body })
    await wrapper.get('[data-slot="code-block-copy"]').trigger('click')
    await flushPromises()
    expect(exec).toHaveBeenCalledWith('copy')
    expect(wrapper.get('[role="status"]').text()).toBe('Copied')
  })

  it('does not announce anything when copying is impossible', async () => {
    Object.defineProperty(navigator, 'clipboard', { value: { writeText: vi.fn().mockRejectedValue(new Error('denied')) }, configurable: true })
    ;(document as unknown as { execCommand: unknown }).execCommand = vi.fn().mockReturnValue(false)
    wrapper = mount(CodeBlock, { props: { code: 'x' }, attachTo: document.body })
    await wrapper.get('[data-slot="code-block-copy"]').trigger('click')
    await flushPromises()
    expect(wrapper.get('[role="status"]').text()).toBe('')
    expect(wrapper.emitted('copy')).toBeUndefined()
  })

  it('hides the copy button with copyable=false and renders the actions slot', () => {
    wrapper = mount(CodeBlock, { props: { code: 'x', filename: 'f', copyable: false }, slots: { actions: '<button id="extra">Run</button>' } })
    expect(wrapper.find('[data-slot="code-block-copy"]').exists()).toBe(false)
    expect(wrapper.find('#extra').exists()).toBe(true)
  })

  it('takes labels from the locale and lets props win', () => {
    const tr = mount(ConfigProvider, { props: { locale: 'tr' }, slots: { default: () => 'x' } })
    tr.unmount()
    wrapper = mount({ components: { ConfigProvider, CodeBlock }, template: '<ConfigProvider locale="tr"><CodeBlock code="x" filename="f" /><CodeBlock code="x" filename="f" copy-label="Own" /></ConfigProvider>' })
    const buttons = wrapper.findAll('[data-slot="code-block-copy"]')
    expect(buttons[0]!.attributes('aria-label')).toBe('Kodu kopyala')
    expect(buttons[1]!.attributes('aria-label')).toBe('Own')
  })

  it('applies glass', () => {
    wrapper = mount(CodeBlock, { props: { code: 'x', glass: true } })
    expect(wrapper.attributes('data-glass')).toBe('')
    expect(wrapper.classes().join(' ')).toContain('backdrop-blur')
  })

  it('highlights with Shiki after mount and keeps the same lines', async () => {
    wrapper = mount(CodeBlock, { props: { code: 'const a = 1\nlet b = "x"', lang: 'ts' }, attachTo: document.body })
    await expect.poll(() => wrapper!.attributes('data-highlighted')).toBe('')
    const lines = wrapper.findAll('[data-slot="code-block-line"]')
    expect(lines).toHaveLength(2)
    expect(lines[0]!.text()).toBe('const a = 1')
    expect(lines[0]!.html()).toContain('var(--elf-code-')
  })

  it('keeps plain code for an unknown language', async () => {
    wrapper = mount(CodeBlock, { props: { code: 'x y', lang: 'no-such-language' }, attachTo: document.body })
    await flushPromises()
    await new Promise(r => setTimeout(r, 50))
    expect(wrapper.attributes('data-highlighted')).toBeUndefined()
    expect(wrapper.text()).toContain('x y')
  })
})

describe('CodeBlockTabs', () => {
  const files = [
    { filename: 'a.ts', code: 'const a = 1', lang: 'ts' },
    { filename: 'b.json', code: '{}', lang: 'json' },
  ]
  it('renders a tab per file and shows the first', () => {
    wrapper = mount(CodeBlockTabs, { props: { files, label: 'Files' }, attachTo: document.body })
    const tabs = wrapper.findAll('[role="tab"]')
    expect(tabs.map(t => t.text())).toEqual(['a.ts', 'b.json'])
    expect(tabs[0]!.attributes('aria-selected')).toBe('true')
    expect(wrapper.get('[role="tablist"]').attributes('aria-label')).toBe('Files')
    expect(wrapper.text()).toContain('const a = 1')
  })
  it('selects a tab with v-model', async () => {
    wrapper = mount(CodeBlockTabs, { props: { files, modelValue: 'b.json' }, attachTo: document.body })
    expect(wrapper.findAll('[role="tab"]')[1]!.attributes('aria-selected')).toBe('true')
  })
})
