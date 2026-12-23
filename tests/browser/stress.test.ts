import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { page } from 'vitest/browser'
import { createApp } from 'vue'
import { settle, setTheme } from './support'
import Stress from './stress/Stress.vue'

/**
 * "Break the UI": every component is mounted with worst-case content (long unbroken words, a 40-character name, a
 * 10-digit number, an empty list, page 9999 of 10000) at a phone width and a desktop width. For each case:
 * - nothing throws or warns while mounting;
 * - the page never scrolls sideways;
 * - no element pokes out of the page, unless a scroll container (overflow auto or scroll) owns the overflow;
 * - text that a box clips (overflow hidden) shows an ellipsis or wraps, so it is never cut off silently;
 * - floating layers (select, combobox, dialog, tooltip, toast) stay inside the viewport.
 */
const widths = [360, 1280] as const
const height = 800
const cases = [
  'button', 'badge', 'avatar', 'card', 'breadcrumb', 'tabs', 'select', 'combobox', 'toast', 'dialog', 'stat-card', 'data-table',
  'pagination', 'sidebar', 'tags-input', 'datum', 'meter', 'link', 'timeline', 'tooltip',
  'bracket', 'button-group', 'item', 'native-select',
]

const problems: string[] = []
let unmount: (() => void) | undefined

beforeEach(() => {
  problems.length = 0
})
afterEach(async () => {
  unmount?.()
  unmount = undefined
  await page.viewport(1280, height)
})

async function mountStress(name: string) {
  const el = document.createElement('div')
  el.id = 'stress-root'
  document.body.append(el)
  const app = createApp(Stress, { name })
  app.config.errorHandler = (err) => { problems.push(`error: ${String(err)}`) }
  app.config.warnHandler = (msg) => { problems.push(`warn: ${msg}`) }
  app.mount(el)
  unmount = () => {
    app.unmount()
    el.remove()
  }
  await settle(150)
  return el
}

function describeEl(el: Element) {
  const text = (el.textContent ?? '').trim().replace(/\s+/g, ' ').slice(0, 30)
  const slot = el.getAttribute('data-slot')
  return `<${el.tagName.toLowerCase()}${slot ? ` data-slot="${slot}"` : ''}> "${text}"`
}

/** True when an ancestor below `root` clips or scrolls horizontally: the overflow of its descendants is its own business. */
function hasScrollOwner(el: Element, root: Element) {
  for (let p = el.parentElement; p && p !== root && p !== document.body; p = p.parentElement) {
    const ox = getComputedStyle(p).overflowX
    if (ox !== 'visible') return true
  }
  return false
}

/** Elements whose box leaves the viewport width, or whose clipped text has no ellipsis. */
function layoutProblems(width: number) {
  const out: string[] = []
  const doc = document.documentElement
  if (doc.scrollWidth > width) out.push(`page scrolls sideways: scrollWidth ${doc.scrollWidth} > ${width}`)
  for (const el of document.body.querySelectorAll('*')) {
    if (el.closest('#pointer-park, [aria-hidden="true"][data-radix-focus-guard], script, style')) continue
    const cs = getComputedStyle(el)
    if (cs.display === 'none' || cs.visibility === 'hidden') continue
    const r = el.getBoundingClientRect()
    // Visually hidden text (sr-only) is a 1px clip on purpose.
    if (r.width <= 2 && r.height <= 2) continue
    if ((r.right > width + 0.5 || r.left < -0.5) && !hasScrollOwner(el, document.body) && cs.position !== 'fixed') {
      out.push(`${describeEl(el)} spans ${Math.round(r.left)}..${Math.round(r.right)} of ${width}`)
    }
    // Clipped text: a box with overflow hidden whose content is wider than the box must say so with an ellipsis.
    if ((cs.overflowX === 'hidden' || cs.overflowX === 'clip') && el.scrollWidth > el.clientWidth + 1) {
      const textual = [...el.childNodes].some(n => n.nodeType === Node.TEXT_NODE && (n.textContent ?? '').trim() !== '')
      if (textual && cs.textOverflow !== 'ellipsis') out.push(`${describeEl(el)} clips text without an ellipsis (${el.scrollWidth} > ${el.clientWidth})`)
    }
  }
  return out
}

describe.each(widths)('stress content at %ipx', (width) => {
  it.each(cases)('%s survives worst-case content', async (name) => {
    setTheme('elf')
    await page.viewport(width, height)
    await mountStress(name)
    expect(document.body.textContent!.length, 'something rendered').toBeGreaterThan(0)
    expect(problems).toEqual([])
    expect(layoutProblems(width)).toEqual([])
  })
})

describe.each(widths)('floating layers at %ipx', (width) => {
  async function open(name: string) {
    setTheme('elf')
    await page.viewport(width, height)
    await mountStress(name)
  }
  const inViewport = (el: Element) => {
    const r = el.getBoundingClientRect()
    return { left: r.left >= -0.5, right: r.right <= width + 0.5, top: r.top >= -0.5, bottom: r.bottom <= height + 0.5, width: r.width }
  }

  it('select keeps long options inside the viewport', async () => {
    await open('select')
    const content = document.querySelector<HTMLElement>('[data-slot="select-content"]')!
    expect(content).not.toBeNull()
    expect(inViewport(content)).toMatchObject({ left: true, right: true })
    expect(content.scrollWidth).toBeLessThanOrEqual(content.clientWidth + 1)
  })

  it('combobox keeps long options inside the viewport', async () => {
    await open('combobox')
    const content = document.querySelector<HTMLElement>('[data-slot="combobox-list"]')!
    expect(content).not.toBeNull()
    expect(inViewport(content)).toMatchObject({ left: true, right: true })
  })

  it('dialog with very long content scrolls and keeps its edges on screen', async () => {
    await open('dialog')
    const dialog = document.querySelector<HTMLElement>('[data-slot="dialog-content"]')!
    expect(inViewport(dialog)).toMatchObject({ left: true, right: true, top: true, bottom: true })
    const scrollers = [dialog, ...dialog.querySelectorAll<HTMLElement>('*')].filter(e => ['auto', 'scroll'].includes(getComputedStyle(e).overflowY) && e.scrollHeight > e.clientHeight)
    expect(scrollers.length, 'long dialog content must scroll inside the dialog').toBeGreaterThan(0)
    expect(document.documentElement.scrollHeight).toBeLessThanOrEqual(height)
  })

  it('tooltip with a very long text stays inside the viewport', async () => {
    await open('tooltip')
    const tip = document.querySelector<HTMLElement>('[data-slot="tooltip-content"]')!
    expect(tip).not.toBeNull()
    expect(inViewport(tip)).toMatchObject({ left: true, right: true })
  })

  it('toast with a long title and description stays inside the viewport and wraps', async () => {
    await open('toast')
    const toast = document.querySelector<HTMLElement>('[data-slot="toast"]')!
    expect(toast).not.toBeNull()
    expect(inViewport(toast)).toMatchObject({ left: true, right: true, top: true, bottom: true })
    expect(toast.scrollWidth).toBeLessThanOrEqual(toast.clientWidth + 1)
  })
})

describe('stress cases that need an exact answer', () => {
  it('data table shows an empty state for 0 rows and the cell for 1 row', async () => {
    setTheme('elf')
    await page.viewport(360, height)
    const el = await mountStress('data-table')
    const tables = el.querySelectorAll('table')
    expect(tables).toHaveLength(3)
    expect(tables[1]!.textContent).toMatch(/no results/i)
    expect(tables[2]!.textContent).toContain('Only row')
  })

  it('paginator on page 9999 of 10000 shows the current page and the last page', async () => {
    setTheme('elf')
    await page.viewport(360, height)
    const el = await mountStress('pagination')
    const text = el.textContent!
    expect(text).toContain('9999')
    expect(text).toContain('10000')
  })

  it('avatar initials stay at one or two letters for 1 and 40 character names', async () => {
    setTheme('elf')
    await page.viewport(360, height)
    const el = await mountStress('avatar')
    for (const f of el.querySelectorAll('[data-slot="avatar-fallback"]')) expect(f.textContent!.trim().length).toBeLessThanOrEqual(2)
  })
})
