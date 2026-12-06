import { afterEach, describe, expect, it } from 'vitest'
import { userEvent } from 'vitest/browser'
import DatumDefault from '../../src/components/datum/examples/Default.vue'
import DatumStale from '../../src/components/datum/examples/Stale.vue'
import GradientTextOnce from '../../src/components/gradient-text/examples/Once.vue'
import MeterDefault from '../../src/components/meter/examples/Default.vue'
import MeterVertical from '../../src/components/meter/examples/Vertical.vue'
import MeterZones from '../../src/components/meter/examples/Zones.vue'
import StatCardPlaceholder from '../../src/components/stat-card/examples/Placeholder.vue'
import StatusGlyphLive from '../../src/components/status-glyph/examples/Live.vue'
import StatusGlyphStatuses from '../../src/components/status-glyph/examples/Statuses.vue'
import { axeViolations, behaviorThemes, mountComponent, settle, setTheme } from './support'

let unmount: (() => void) | undefined
afterEach(() => {
  unmount?.()
  unmount = undefined
})

async function show(component: Parameters<typeof mountComponent>[0]) {
  const mounted = await mountComponent(component)
  unmount = mounted.unmount
  return mounted
}

describe.each(behaviorThemes)('honest data components in the %s theme', (theme) => {
  describe('Datum', () => {
    it('opens the provenance with the keyboard, closes on Escape and returns focus to the button', async () => {
      setTheme(theme)
      const { el } = await show(DatumDefault)
      const trigger = el.querySelector<HTMLElement>('[data-slot="datum-trigger"]')!
      expect(trigger.textContent).toContain('Source for Battery voltage')
      trigger.focus()
      await userEvent.keyboard('{Enter}')
      await settle(150)
      const content = document.querySelector<HTMLElement>('[data-slot="datum-content"]')!
      expect(content.getAttribute('role')).toBe('dialog')
      expect(content.textContent).toContain('Pit battery sensor')
      expect(content.textContent).toContain('Median of 5 readings')
      expect(await axeViolations(document)).toEqual([])
      await userEvent.keyboard('{Escape}')
      await settle(150)
      expect(document.querySelector('[data-slot="datum-content"]')).toBeNull()
      expect(document.activeElement).toBe(trigger)
    })

    it('shows the stale state as visible text, not only a colour', async () => {
      setTheme(theme)
      const { el } = await show(DatumStale)
      const stale = el.querySelectorAll<HTMLElement>('[data-slot="datum-stale"]')
      expect(stale).toHaveLength(1)
      expect(stale[0]!.textContent!.trim()).toBe('Stale')
      expect(stale[0]!.getBoundingClientRect().width).toBeGreaterThan(0)
    })
  })

  describe('Meter', () => {
    it('exposes the meter pattern with the zone in its value text', async () => {
      setTheme(theme)
      const { el } = await show(MeterDefault)
      const meter = el.querySelector<HTMLElement>('[role="meter"]')!
      expect(meter.getAttribute('aria-valuenow')).toBe('12.4')
      expect(meter.getAttribute('aria-valuemin')).toBe('10')
      expect(meter.getAttribute('aria-valuemax')).toBe('15')
      expect(meter.getAttribute('aria-valuetext')).toBe('12.4 V of 15 V, Good')
      expect(meter.getAttribute('aria-labelledby')).toBeTruthy()
      expect(el.querySelector('[data-slot="meter-value"]')!.textContent).toBe('12.4 V of 15 V, Good')
    })

    it('draws a different fill token for every zone and fills a vertical meter from the bottom', async () => {
      setTheme(theme)
      const { el } = await show(MeterZones)
      const fills = [...el.querySelectorAll<HTMLElement>('[data-slot="meter-indicator"]')].map(n => getComputedStyle(n).backgroundColor)
      expect(new Set(fills).size).toBe(3)
      unmount?.()
      const vertical = await show(MeterVertical)
      const track = vertical.el.querySelector<HTMLElement>('[role="meter"]')!.getBoundingClientRect()
      const fill = vertical.el.querySelector<HTMLElement>('[data-slot="meter-indicator"]')!.getBoundingClientRect()
      expect(fill.height).toBeGreaterThan(0)
      expect(fill.height).toBeLessThan(track.height)
      expect(Math.abs(fill.bottom - track.bottom)).toBeLessThan(1)
    })
  })

  describe('StatusGlyph', () => {
    it('renders every status as its own shape with a text label', async () => {
      setTheme(theme)
      const { el } = await show(StatusGlyphStatuses)
      const glyphs = [...el.querySelectorAll<HTMLElement>('[data-slot="status-glyph"]')]
      expect(glyphs.map(g => g.textContent!.trim())).toEqual(['OK', 'Warning', 'Error', 'Information', 'Pending', 'Unknown'])
      for (const glyph of glyphs) expect(glyph.querySelector('svg')!.getBoundingClientRect().width).toBeGreaterThan(0)
    })

    it('is a polite status region that updates once on change and never loops', async () => {
      setTheme(theme)
      const { el } = await show(StatusGlyphLive)
      const glyph = el.querySelector<HTMLElement>('[data-slot="status-glyph"]')!
      expect(glyph.getAttribute('role')).toBe('status')
      expect(glyph.textContent).toContain('Waiting for the field connection')
      expect(glyph.querySelector('svg')!.getAnimations()).toHaveLength(0)
      await userEvent.click(el.querySelector<HTMLElement>('button')!)
      await expect.poll(() => glyph.textContent).toContain('Match data uploaded')
      expect(glyph.getAttribute('data-status')).toBe('ok')
      await settle()
      for (const animation of document.getAnimations()) expect(animation.effect?.getTiming().iterations).not.toBe(Infinity)
    })
  })

  describe('StatCard placeholder', () => {
    it('shows the Sample marker and describes the value as sample data', async () => {
      setTheme(theme)
      const { el } = await show(StatCardPlaceholder)
      const card = el.querySelector<HTMLElement>('[data-placeholder]')!
      expect(card.querySelector('[data-slot="stat-card-placeholder"]')!.textContent!.trim()).toBe('Sample')
      const description = document.getElementById(card.getAttribute('aria-describedby')!)!
      expect(description.textContent).toContain('sample data')
      expect(el.querySelectorAll('[data-placeholder]')).toHaveLength(1)
    })
  })

  describe('GradientText animate="once"', () => {
    it('runs a single finite pass and then stops, unless reduced motion is preferred', async () => {
      setTheme(theme)
      const { el } = await show(GradientTextOnce)
      const text = el.querySelector<HTMLElement>('[data-slot="gradient-text"]')!
      const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches
      const style = getComputedStyle(text)
      expect(style.animationName).toBe(reduced ? 'none' : 'elf-gradient-shimmer')
      if (!reduced) {
        expect(style.animationIterationCount).toBe('1')
        await expect.poll(() => text.getAnimations().filter(a => a.playState === 'running').length, { timeout: 8000 }).toBe(0)
      }
    })
  })
})
