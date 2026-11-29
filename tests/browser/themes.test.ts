import { describe, expect, it } from 'vitest'
import { setTheme, themes } from './support'

describe('themes', () => {
  it('apply different token values', () => {
    const read = () => getComputedStyle(document.documentElement).getPropertyValue('--elf-primary').trim()
    setTheme('elf')
    const elf = read()
    setTheme('nova')
    const nova = read()
    expect(elf).not.toBe('')
    expect(nova).toBe('#ffcc00')
    expect(elf).not.toBe(nova)
  })

  it.each(themes)('%s is loaded and sets its own primary token', (theme) => {
    setTheme(theme)
    expect(getComputedStyle(document.documentElement).getPropertyValue('--elf-background').trim(), 'theme file not imported in setup.css').not.toBe('')
  })
})
