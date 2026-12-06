import { describe, expect, it } from 'vitest'
import * as api from '../index'
import { elfInternalComponents } from './internal-components'

const partNames = Object.keys(import.meta.glob('../components/*/*.vue')).map(path => path.split('/').pop()!.replace(/\.vue$/, ''))

describe('Nuxt module component registration', () => {
  it('auto-registers only components that the package root exports', () => {
    const registered = partNames.filter(name => !(elfInternalComponents as readonly string[]).includes(name))
    const notExported = registered.filter(name => !(`Elf${name}` in api))
    expect(notExported).toEqual([])
  })

  it('lists only components that exist and are really internal', () => {
    for (const name of elfInternalComponents) {
      expect(partNames).toContain(name)
      expect(`Elf${name}` in api).toBe(false)
    }
  })
})
