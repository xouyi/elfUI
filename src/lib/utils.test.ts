import { describe, expect, it } from 'vitest'
import { cn } from './utils'

describe('cn', () => {
  it('lets a later h-* replace an earlier min-h-* so consumers can still set a height', () => {
    expect(cn('min-h-9 px-4', 'h-7')).toBe('px-4 h-7')
  })

  it('keeps both when min-h-* comes last', () => {
    expect(cn('h-9', 'min-h-20')).toBe('h-9 min-h-20')
  })

  it('still resolves ordinary conflicts', () => {
    expect(cn('px-2 text-sm', 'px-4')).toBe('text-sm px-4')
  })
})
