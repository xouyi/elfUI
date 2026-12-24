import type { ThemeName } from '../browser/support'
import { ElfBadge, ElfButton, ElfCard, ElfCardContent, ElfInput, ElfSeparator, ElfTabs, ElfTabsContent, ElfTabsList, ElfTabsTrigger } from '@xouyi/elfui'
import { server, userEvent } from 'vitest/browser'
import { afterEach, beforeAll, describe, expect, it } from 'vitest'
import { defineComponent, h } from 'vue'
import { mountComponent, setTheme } from '../browser/support'

// The same few components in Firefox and WebKit: the shape tokens rely on style queries, corner-shape and a clip-path
// fallback, which only Chromium exercises in the main browser project.
const themes: ThemeName[] = ['elf', 'nova', 'vampirelf', 'darkelf', 'woodelf']

const Specimen = defineComponent(() => () => h('div', { style: 'width: 360px; padding: 16px' }, [
  h(ElfCard, () => h(ElfCardContent, { class: 'space-y-4' }, () => [
    h(ElfButton, () => 'Reserve'),
    h(ElfBadge, { as: 'a', href: '#loaf', variant: 'outline' }, () => 'Rye'),
    h(ElfInput, { 'aria-label': 'Name' }),
    h(ElfSeparator),
    h(ElfTabs, { defaultValue: 'loans' }, () => [
      h(ElfTabsList, { 'aria-label': 'Account' }, () => h(ElfTabsTrigger, { value: 'loans' }, () => 'Loans')),
      h(ElfTabsContent, { value: 'loans' }, () => 'Two books'),
    ]),
  ])),
]))

const engine = server.browser
let styleQueries = false
const cornerShape = CSS.supports('corner-shape', 'bevel')

beforeAll(() => {
  // CSS.supports cannot ask about at-rules, so style queries are probed by applying one.
  const probe = document.createElement('div')
  probe.innerHTML = '<style>@container style(--elf-probe: on) { #elf-probe { visibility: hidden } }</style><div style="--elf-probe: on"><i id="elf-probe"></i></div>'
  document.body.append(probe)
  styleQueries = getComputedStyle(probe.querySelector('#elf-probe')!).visibility === 'hidden'
  probe.remove()
})

it('reports which shape path this engine takes', () => {
  console.warn(`[${engine}] style queries: ${styleQueries ? 'yes' : 'no'}, corner-shape: ${cornerShape ? 'yes' : 'no (clip-path fallback)'}`)
})

let unmount: (() => void) | undefined
afterEach(() => {
  unmount?.()
  unmount = undefined
})

async function show(theme: ThemeName) {
  setTheme(theme)
  const mounted = await mountComponent(Specimen)
  unmount = mounted.unmount
  const get = (slot: string) => mounted.el.querySelector<HTMLElement>(`[data-slot="${slot}"]`)!
  return { el: mounted.el, get }
}

/** A box-shadow layer that draws something: a visible colour and a non-zero spread. */
function hasSpread(boxShadow: string) {
  return boxShadow.split(/,(?![^()]*\))/).some((layer) => {
    const lengths = layer.replace(/[a-z-]+\([^()]*\)/g, '').match(/-?[\d.]+px/g) ?? []
    return !/rgba\([^)]*,\s*0\)|transparent/.test(layer) && Number.parseFloat(lengths[3] ?? '0') !== 0
  })
}

describe.each(themes)('%s theme', (theme) => {
  it('renders every component with a size and without horizontal overflow', async () => {
    const { el, get } = await show(theme)
    for (const slot of ['card', 'button', 'badge', 'input', 'separator', 'tabs-trigger']) {
      const element = get(slot)
      const box = element.getBoundingClientRect()
      expect(box.width, `${slot} width`).toBeGreaterThan(0)
      expect(box.height, `${slot} height`).toBeGreaterThan(0)
      expect(element.scrollWidth, `${slot} overflows`).toBeLessThanOrEqual(element.clientWidth + 1)
    }
    const root = el.firstElementChild!
    expect(root.scrollWidth, 'the page overflows').toBeLessThanOrEqual(root.clientWidth)
  })

  it('keeps a valid shape whatever the engine supports, with nothing clipped away', async () => {
    const { get } = await show(theme)
    for (const slot of ['card', 'button', 'badge']) {
      const element = get(slot)
      const style = getComputedStyle(element)
      const corner = style.getPropertyValue('--elf-corner').trim()
      const where = `${slot}, --elf-corner: ${corner}`
      if (!styleQueries || corner === 'round') {
        // Untouched by the shape rules: the component's own radius utility (which may be 0px in a sharp theme).
        expect(style.clipPath, where).toBe('none')
        expect(Number.parseFloat(style.borderTopLeftRadius), where).toBeGreaterThanOrEqual(0)
      }
      else if (corner === 'square') {
        expect(style.borderTopRightRadius, where).toBe('0px')
      }
      else if (cornerShape) {
        expect(Number.parseFloat(style.borderTopRightRadius), where).toBeGreaterThan(0)
        expect(style.clipPath, where).toBe('none')
      }
      else {
        expect(style.clipPath, where).toContain('polygon')
      }
      // The middle of the element still paints and takes the pointer: the clip did not swallow it.
      const box = element.getBoundingClientRect()
      const hit = document.elementFromPoint(box.x + box.width / 2, box.y + box.height / 2)
      expect(element.contains(hit), `${where}: clipped away`).toBe(true)
    }
  })

  it('shows a focus indicator on every control reached with the keyboard', async () => {
    const { get } = await show(theme)
    for (const slot of ['button', 'badge', 'input', 'tabs-trigger']) {
      const element = get(slot)
      const restBackground = getComputedStyle(element).backgroundImage
      await userEvent.tab()
      expect(document.activeElement, `Tab did not reach ${slot}`).toBe(element)
      await expect.poll(() => {
        const style = getComputedStyle(element)
        // Without corner-shape a cut corner draws its focus indicator as background layers, so the clip cannot cut it.
        return (style.outlineStyle !== 'none' && Number.parseFloat(style.outlineWidth) > 0) || hasSpread(style.boxShadow) || style.backgroundImage !== restBackground
      }, { message: `${slot}: no focus indicator` }).toBe(true)
    }
  })
})
