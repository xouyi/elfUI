import { userEvent } from 'vitest/browser'
import { describe, expect, it } from 'vitest'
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
