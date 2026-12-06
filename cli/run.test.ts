import { describe, expect, it, vi } from 'vitest'
import { THEMES } from './commands/init'
import { elfThemes } from '../src/lib/themes'
import { COMMAND_FLAGS, run } from './run'

describe('run: flag validation', () => {
  it('rejects an unknown flag with a clear error', async () => {
    await expect(run(['add', 'button', '--overwite'])).rejects.toThrow('Unknown flag --overwite for "add"')
    await expect(run(['list', '--bogus'])).rejects.toThrow('Allowed: --registry, --json, --cwd')
  })

  it('rejects a known flag on a command that does not read it', async () => {
    await expect(run(['list', '--overwrite'])).rejects.toThrow('Unknown flag --overwrite for "list"')
    await expect(run(['diff', 'button', '--json'])).rejects.toThrow('Unknown flag --json for "diff"')
  })

  it('still accepts every documented flag and help/version everywhere', async () => {
    const log = vi.spyOn(console, 'log').mockImplementation(() => {})
    expect(await run(['add', '--help'])).toBe(0)
    expect(await run(['list', '--version'])).toBe(0)
    log.mockRestore()
    const documented = ['theme', 'path', 'overwrite', 'registry', 'no-install', 'dry-run', 'cwd', 'json', 'yes', 'product', 'audience', 'energy', 'rhythm', 'motion', 'force']
    const allowed = new Set(Object.values(COMMAND_FLAGS).flat())
    for (const flag of documented) expect(allowed.has(flag)).toBe(true)
  })
})

describe('init theme list', () => {
  it('matches elfThemes in src/lib/themes.ts', () => {
    expect([...THEMES]).toEqual([...elfThemes])
  })
})
