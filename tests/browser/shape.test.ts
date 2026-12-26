import { cdp, userEvent } from 'vitest/browser'
import { afterEach, describe, expect, it } from 'vitest'
import { defineComponent, h } from 'vue'
import { Alert, AlertTitle } from '../../src/components/alert'
import { CodeBlock } from '../../src/components/code-block'
import { Dialog, DialogContent, DialogDescription, DialogTitle } from '../../src/components/dialog'
import { Input } from '../../src/components/input'
import { InputGroup } from '../../src/components/input-group'
import { NumberField, NumberFieldInput } from '../../src/components/number-field'
import { Skeleton } from '../../src/components/skeleton'
import { SplitterGroup, SplitterHandle, SplitterPanel } from '../../src/components/splitter'
import { StatCard } from '../../src/components/stat-card'
import { TagsInput, TagsInputInput } from '../../src/components/tags-input'
import { Timeline, TimelineConnector, TimelineItem, TimelineMarker } from '../../src/components/timeline'
import ShapeLanguage from '../../src/components/card/examples/ShapeLanguage.vue'
import { mountComponent, setTheme } from './support'

// The shape tokens (--elf-corner, --elf-rule, --elf-focus-style) are applied by style queries in styles.css.
describe('shape tokens', () => {
  it('cuts the corner, dashes the separator and draws the focus bar; a plain theme does none of it', async () => {
    setTheme('elf')
    const { el, unmount } = await mountComponent(ShapeLanguage)
    try {
      const card = el.querySelector<HTMLElement>('[data-slot="card"]')!
      const separator = el.querySelector<HTMLElement>('[data-slot="separator"]')!
      const button = el.querySelector<HTMLElement>('[data-slot="button"]')!
      expect(getComputedStyle(card).borderTopLeftRadius).toBe('0px')
      expect(getComputedStyle(card).borderTopRightRadius).toBe('20px')
      expect(getComputedStyle(separator).maskImage).toContain('repeating-linear-gradient')
      await userEvent.tab()
      await expect.poll(() => getComputedStyle(button).boxShadow).toContain('0px -7px 0px 0px inset')

      el.querySelector<HTMLElement>('[style]')!.removeAttribute('style')
      expect(getComputedStyle(card).borderTopLeftRadius).not.toBe('0px')
      expect(getComputedStyle(separator).maskImage).toBe('none')
      await expect.poll(() => getComputedStyle(button).boxShadow).not.toContain('inset 0px -7px')
      expect(getComputedStyle(button).boxShadow).not.toContain('-7px')
    }
    finally {
      unmount()
    }
  })
})

const Surfaces = defineComponent({
  setup: () => () => h('div', { class: 'grid w-80 gap-3 p-4' }, [
    h(Input, { 'aria-label': 'Name', 'class': 'input-probe' }),
    h(InputGroup, null, () => h('input', { 'aria-label': 'Grouped' })),
    h(InputGroup, null, () => h(Input, { 'aria-label': 'Nested', 'class': 'nested-probe' })),
    h(NumberField, { defaultValue: 1 }, () => h(NumberFieldInput, { 'aria-label': 'Count' })),
    h(TagsInput, { modelValue: ['one'] }, () => h(TagsInputInput, { 'aria-label': 'Tags' })),
    h(Alert, null, () => h(AlertTitle, null, () => 'Heads up')),
    h(StatCard, { label: 'Orders', value: '12' }),
    h(Skeleton, { class: 'size-10 rounded-full' }),
    h(CodeBlock, { code: 'a', filename: 'a.txt' }),
    h(SplitterGroup, { direction: 'horizontal', class: 'h-20' }, () => [h(SplitterPanel, null, () => 'a'), h(SplitterHandle), h(SplitterPanel, null, () => 'b')]),
    h(Timeline, null, () => [0, 1].map(key => h(TimelineItem, { key }, () => [h(TimelineMarker), h(TimelineConnector)]))),
  ]),
})

const Modal = defineComponent({
  setup: () => () => h(Dialog, { open: true }, () => h(DialogContent, null, () => [
    h(DialogTitle, null, () => 'Title'),
    h(DialogDescription, null, () => 'Body'),
  ])),
})

const root = document.documentElement
function setTokens(tokens: Record<string, string>) {
  for (const [name, value] of Object.entries(tokens)) root.style.setProperty(`--elf-${name}`, value)
}
const slot = (name: string, within: ParentNode = document) => within.querySelector<HTMLElement>(`[data-slot="${name}"]`)!
const css = (element: Element) => getComputedStyle(element)

/** Every style rule with the at-rules around it, across the compiled sheets. */
function styleRules() {
  const found: { rule: CSSStyleRule, parents: CSSRule[] }[] = []
  const walk = (rules: CSSRuleList, parents: CSSRule[]) => {
    for (const rule of rules) {
      if (rule instanceof CSSStyleRule) found.push({ rule, parents })
      if ('cssRules' in rule) walk((rule as CSSGroupingRule).cssRules, [...parents, rule])
    }
  }
  for (const sheet of document.styleSheets) walk(sheet.cssRules, [])
  return found
}

describe('shape token coverage', () => {
  afterEach(() => root.removeAttribute('style'))

  it('leaves the default theme as it was', async () => {
    setTheme('elf')
    const { el, unmount } = await mountComponent(Surfaces)
    try {
      for (const name of ['input', 'number-field', 'alert', 'stat-card']) expect(css(slot(name, el)).borderTopRightRadius).not.toBe('0px')
      expect(css(slot('timeline-connector', el)).maskImage).toBe('none')
      expect(css(slot('splitter-handle', el)).backgroundImage).toBe('none')
      expect(css(slot('code-block-header', el)).borderBottomStyle).toBe('solid')
    }
    finally {
      unmount()
    }
  })

  it('cuts surfaces, squares small controls and keeps circles', async () => {
    setTheme('elf')
    setTokens({ corner: 'cut' })
    const { el, unmount } = await mountComponent(Surfaces)
    const dialog = await mountComponent(Modal)
    try {
      expect(css(slot('alert', el)).borderTopRightRadius).toBe('10px')
      expect(css(slot('code-block', el)).borderTopRightRadius).toBe('10px')
      expect(css(slot('stat-card', el)).borderTopRightRadius).toBe('20px')
      expect(css(slot('dialog-content')).borderTopRightRadius).toBe('20px')
      for (const name of ['input', 'input-group', 'number-field', 'tags-input']) expect(css(slot(name, el)).borderTopRightRadius).toBe('0px')
      expect(css(slot('skeleton', el)).borderTopRightRadius).not.toBe('0px')
      setTokens({ corner: 'square' })
      for (const name of ['alert', 'input', 'stat-card']) expect(css(slot(name, el)).borderTopRightRadius).toBe('0px')
      expect(css(slot('dialog-content')).borderTopRightRadius).toBe('0px')
      expect(css(slot('skeleton', el)).borderTopRightRadius).not.toBe('0px')
    }
    finally {
      dialog.unmount()
      unmount()
    }
  })

  it('draws the dividing lines in the rule style', async () => {
    setTheme('elf')
    setTokens({ rule: 'dashed' })
    const { el, unmount } = await mountComponent(Surfaces)
    try {
      // `to bottom` is the default direction and is dropped from the computed value.
      expect(css(slot('timeline-connector', el)).maskImage).toContain('repeating-linear-gradient')
      expect(css(slot('timeline-connector', el)).maskImage).not.toContain('to right')
      expect(css(slot('splitter-handle', el)).backgroundImage).toContain('repeating-linear-gradient')
      expect(css(slot('splitter-handle', el)).backgroundColor).toBe('rgba(0, 0, 0, 0)')
      expect(css(slot('code-block-header', el)).borderBottomStyle).toBe('dashed')
    }
    finally {
      unmount()
    }
  })

  it('keeps one focus indicator on a field when the app outlines everything that takes focus', async () => {
    setTheme('elf')
    const appRule = document.createElement('style')
    appRule.textContent = ':focus-visible { outline: 2px solid red; outline-offset: 2px; }'
    document.head.append(appRule)
    const { el, unmount } = await mountComponent(Surfaces)
    try {
      const input = el.querySelector<HTMLInputElement>('[aria-label="Name"]')!
      await userEvent.click(input)
      await expect.poll(() => css(input).boxShadow).not.toBe('none')
      expect(css(input).outlineStyle).toBe('none')
    }
    finally {
      unmount()
      appRule.remove()
    }
  })

  it('puts the focus bar on the wrapper of a field, not on the input inside', async () => {
    setTheme('elf')
    setTokens({ 'focus-style': 'bar' })
    const { el, unmount } = await mountComponent(Surfaces)
    try {
      for (const [label, wrapper] of [['Grouped', 'input-group'], ['Count', 'number-field'], ['Tags', 'tags-input']]) {
        const input = el.querySelector<HTMLInputElement>(`[aria-label="${label}"]`)!
        await userEvent.click(input)
        await expect.poll(() => css(input.closest(`[data-slot="${wrapper}"]`)!).boxShadow).toContain('0px 0px 0px 1px inset')
        expect(css(input).boxShadow).not.toContain('1px inset')
      }
      const nested = el.querySelector<HTMLInputElement>('.nested-probe')!
      await userEvent.click(nested)
      await expect.poll(() => css(nested.parentElement!).boxShadow).toContain('0px 0px 0px 1px inset')
      expect(css(nested).boxShadow).not.toContain('1px inset')
    }
    finally {
      unmount()
    }
  })

  // This Chromium has corner-shape, so the fallback never applies by itself: replay the shipped @supports block as if it did not.
  it('clips the cut corner without corner-shape and keeps the focus indicator inside', async () => {
    setTheme('elf')
    const fallback = styleRules().flatMap(({ parents }) => parents.filter(p => p instanceof CSSSupportsRule && p.conditionText.includes('corner-shape')))[0] as CSSSupportsRule | undefined
    expect(fallback).toBeDefined()
    const forced = document.createElement('style')
    forced.textContent = `@container style(--elf-corner: cut) { ${[...fallback!.cssRules].map(rule => rule.cssText).join('\n')} }`
    document.head.append(forced)
    const { el, unmount } = await mountComponent(ShapeLanguage)
    try {
      expect(css(slot('card', el)).clipPath).toContain('polygon')
      // The clipped border is redrawn along the diagonal.
      expect(css(slot('card', el)).backgroundImage).toContain('linear-gradient')
      const button = slot('button', el)
      el.querySelector<HTMLElement>('[style]')!.style.setProperty('--elf-focus-style', 'ring')
      await userEvent.tab()
      expect(document.activeElement).toBe(button)
      expect(css(button).clipPath).toContain('polygon')
      // The indicator is painted as background layers (four sides and the diagonal), not as a rectangular shadow.
      await expect.poll(() => css(button).backgroundImage.match(/linear-gradient/g)?.length).toBeGreaterThanOrEqual(10)
      expect(css(button).boxShadow).not.toContain('inset')
    }
    finally {
      unmount()
      forced.remove()
    }
  })

  // A browser without style queries drops each @container block whole: nothing corner-shaped may live outside one.
  it('keeps every corner, focus bar and dash rule behind a style query', () => {
    const shaped = styleRules().filter(({ rule }) => rule.selectorText.includes('data-elf-corner') || /mask-image|stroke-dasharray|0px -7px|outline: highlight/i.test(rule.style.cssText) || rule.selectorText.includes('splitter-handle'))
    const unguarded = shaped.filter(({ rule, parents }) => !rule.selectorText.startsWith('.') && !parents.some(p => p instanceof CSSContainerRule && p.cssText.includes('style(')))
    expect(shaped.length).toBeGreaterThan(5)
    expect(unguarded.map(u => u.rule.selectorText)).toEqual([])
  })

  it('stays usable in forced colours: real outlines and visible dashes', async () => {
    setTheme('elf')
    setTokens({ 'corner': 'cut', 'rule': 'dashed', 'focus-style': 'bar' })
    const session = cdp() as unknown as { send: (method: string, params: object) => Promise<unknown> }
    await session.send('Emulation.setEmulatedMedia', { features: [{ name: 'forced-colors', value: 'active' }] })
    const { el, unmount } = await mountComponent(Surfaces)
    try {
      expect(matchMedia('(forced-colors: active)').matches).toBe(true)
      for (const label of ['Name', 'Grouped', 'Count', 'Tags']) {
        const input = el.querySelector<HTMLInputElement>(`[aria-label="${label}"]`)!
        await userEvent.click(input)
        const box = input.closest('[data-slot="input-group"], [data-slot="number-field"], [data-slot="tags-input"]') ?? input
        await expect.poll(() => css(box).outlineStyle).toBe('solid')
        expect(css(box).outlineOffset).toBe('-2px')
      }
      const connector = slot('timeline-connector', el)
      expect(css(connector).maskImage).toContain('repeating-linear-gradient')
      expect(css(connector).backgroundColor).not.toBe(css(document.body).backgroundColor)
      expect(css(slot('alert', el)).borderTopRightRadius).toBe('10px')
    }
    finally {
      unmount()
      await session.send('Emulation.setEmulatedMedia', { features: [] })
    }
  })
})
