import { afterEach, describe, expect, it, vi } from 'vitest'
import { elfClassicPalettes, fetchElfPalette, lospecPaletteJsonUrl, parseElfPalette } from './palette'

const five = ['#264653', '#2a9d8f', '#e9c46a', '#f4a261', '#e76f51']

describe('parseElfPalette', () => {
  it.each([
    'https://coolors.co/264653-2a9d8f-e9c46a-f4a261-e76f51',
    'https://coolors.co/palette/264653-2a9d8f-e9c46a-f4a261-e76f51',
    'https://coolors.co/palette/264653-2a9d8f-e9c46a-f4a261-e76f51/?ref=x#top',
    'coolors.co/264653-2a9d8f-e9c46a-f4a261-e76f51/',
    'https://coolors.co/export/png/264653-2a9d8f-e9c46a-f4a261-e76f51',
  ])('reads Coolors %s', (url) => {
    const p = parseElfPalette(url)
    expect(p?.source).toBe('coolors')
    expect(p?.colors).toEqual(five)
  })

  it('reads Color Hunt', () => {
    const p = parseElfPalette('https://colorhunt.co/palette/22283131363f76abaeeeeeee')
    expect(p?.source).toBe('colorhunt')
    expect(p?.colors).toEqual(['#222831', '#31363f', '#76abae', '#eeeeee'])
  })

  it('reads hex, rgb, oklch and CSS variables in text', () => {
    expect(parseElfPalette('#264653, #2a9d8f')?.colors).toEqual(['#264653', '#2a9d8f'])
    expect(parseElfPalette('#abc #123')?.colors).toEqual(['#aabbcc', '#112233'])
    expect(parseElfPalette('rgb(255, 0, 0) rgba(0 0 255 / 0.5)')?.colors).toEqual(['#ff0000', '#0000ff'])
    expect(parseElfPalette('oklch(0.7 0.1 200) oklch(50% 0.1 30)')?.colors).toHaveLength(2)
    expect(parseElfPalette(':root { --a: #264653; --b: #2a9d8f80; }')?.colors).toEqual(['#264653', '#2a9d8f'])
    expect(parseElfPalette('["264653", "2a9d8f"]')?.colors).toEqual(['#264653', '#2a9d8f'])
    expect(parseElfPalette('{ brand: { 500: "#264653", 600: \'#2a9d8f\' } }')?.colors).toEqual(['#264653', '#2a9d8f'])
    expect(parseElfPalette('264653 2a9d8f')?.colors).toEqual(['#264653', '#2a9d8f'])
    expect(parseElfPalette('264653-2A9D8F')?.colors).toEqual(['#264653', '#2a9d8f'])
    expect(parseElfPalette('#264653 #2a9d8f')?.source).toBe('text')
  })

  it('deduplicates and caps at 32', () => {
    expect(parseElfPalette('#264653 #264653 #2a9d8f')?.colors).toEqual(['#264653', '#2a9d8f'])
    const many = Array.from({ length: 40 }, (_, i) => `#${(i * 400000 + 1000).toString(16).padStart(6, '0')}`).join(' ')
    expect(parseElfPalette(many)?.colors).toHaveLength(32)
  })

  it('returns undefined without two colours or on words', () => {
    expect(parseElfPalette('')).toBeUndefined()
    expect(parseElfPalette('#264653')).toBeUndefined()
    expect(parseElfPalette('decade facade efface')).toBeUndefined()
    expect(parseElfPalette('The quick brown fox, a bad cab #header')).toBeUndefined()
    expect(parseElfPalette('https://coolors.co/')).toBeUndefined()
    expect(parseElfPalette('https://lospec.com/palette-list/endesga-32')).toBeUndefined()
  })
})

describe('lospecPaletteJsonUrl', () => {
  it('maps Lospec URLs to their JSON URL', () => {
    expect(lospecPaletteJsonUrl('https://lospec.com/palette-list/endesga-32')).toBe('https://lospec.com/palette-list/endesga-32.json')
    expect(lospecPaletteJsonUrl('https://lospec.com/palette-list/endesga-32/')).toBe('https://lospec.com/palette-list/endesga-32.json')
    expect(lospecPaletteJsonUrl('lospec.com/palette-list/endesga-32.json?x=1')).toBe('https://lospec.com/palette-list/endesga-32.json')
  })

  it('ignores everything else', () => {
    expect(lospecPaletteJsonUrl('https://coolors.co/264653-2a9d8f')).toBeUndefined()
    expect(lospecPaletteJsonUrl('https://lospec.com/palette-list/')).toBeUndefined()
    expect(lospecPaletteJsonUrl('hello')).toBeUndefined()
  })
})

describe('fetchElfPalette', () => {
  afterEach(() => vi.unstubAllGlobals())

  it('fetches a Lospec palette', async () => {
    const fetchMock = vi.fn(async () => new Response(JSON.stringify({ name: 'Endesga 32', author: 'ENDESGA', colors: ['be4a2f', 'd77643', 'BE4A2F', 'ead4aa'] })))
    vi.stubGlobal('fetch', fetchMock)
    const p = await fetchElfPalette('https://lospec.com/palette-list/endesga-32')
    expect(fetchMock).toHaveBeenCalledWith('https://lospec.com/palette-list/endesga-32.json')
    expect(p).toMatchObject({ name: 'Endesga 32', source: 'lospec', colors: ['#be4a2f', '#d77643', '#ead4aa'] })
    expect(p.credit).toContain('ENDESGA')
  })

  it('throws readable errors', async () => {
    vi.stubGlobal('fetch', vi.fn(async () => new Response('nope', { status: 404 })))
    await expect(fetchElfPalette('https://lospec.com/palette-list/missing')).rejects.toThrow('not found')
    vi.stubGlobal('fetch', vi.fn(async () => { throw new TypeError('offline') }))
    await expect(fetchElfPalette('https://lospec.com/palette-list/x')).rejects.toThrow('Could not reach Lospec')
    vi.stubGlobal('fetch', vi.fn(async () => new Response(JSON.stringify({ colors: [] }))))
    await expect(fetchElfPalette('https://lospec.com/palette-list/x')).rejects.toThrow('No colours found')
  })

  it('parses non-Lospec input without fetching', async () => {
    const fetchMock = vi.fn()
    vi.stubGlobal('fetch', fetchMock)
    expect((await fetchElfPalette('https://coolors.co/264653-2a9d8f')).colors).toHaveLength(2)
    await expect(fetchElfPalette('nothing here')).rejects.toThrow('No colours found')
    expect(fetchMock).not.toHaveBeenCalled()
  })
})

describe('elfClassicPalettes', () => {
  it('ships valid Wada palettes', () => {
    expect(elfClassicPalettes.length).toBeGreaterThan(300)
    for (const p of elfClassicPalettes) {
      expect(p.source).toBe('wada')
      expect(p.colors.length).toBeGreaterThanOrEqual(2)
      expect(p.colors.every(c => /^#[0-9a-f]{6}$/.test(c))).toBe(true)
      expect(new Set(p.colors).size).toBe(p.colors.length)
    }
  })
})
