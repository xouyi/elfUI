import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { describe, expect, it } from 'vitest'

const source = readFileSync(fileURLToPath(new URL('../index.ts', import.meta.url)), 'utf8')

const components = [...source.matchAll(/\b(\w+) as Elf(\w+)\b/g)].map(m => m[2])
const typeExports = new Set(
  [...source.matchAll(/export type \{([^}]*)\}/g)].flatMap(m => m[1].split(',').map(s => s.trim()).filter(Boolean)),
)

// Components that take no props at all, so there is nothing to type.
const withoutProps = new Set(['FieldControl'])

describe('public props types', () => {
  it('finds the component exports', () => {
    expect(components.length).toBeGreaterThan(250)
  })

  it('exports a <Name>Props type for every Elf component', () => {
    const missing = components.filter(name => !withoutProps.has(name) && !typeExports.has(`${name}Props`))
    expect(missing).toEqual([])
  })
})
