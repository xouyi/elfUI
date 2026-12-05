import { describe, expect, it } from 'vitest'
import { glassClasses } from './glass'
import { cn } from './utils'

describe('glassClasses', () => {
  it('reads the glass theme tokens', () => {
    for (const token of ['--elf-glass-bg', '--elf-glass-border', '--elf-glass-blur', '--elf-glass-highlight', '--elf-glass-sheen'])
      expect(glassClasses).toContain(token)
  })

  it('replaces opaque utilities when merged last and yields to consumer classes', () => {
    const merged = cn('border bg-card shadow-sm', glassClasses)
    expect(merged).not.toContain('bg-card')
    expect(merged).not.toContain('shadow-sm')
    expect(cn(glassClasses, 'bg-red-500')).not.toContain('--elf-glass-bg')
    expect(cn(glassClasses, 'border-red-500')).not.toContain('--elf-glass-border')
  })
})
