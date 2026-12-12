import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { COMMAND_FLAGS, run } from '../run'
import { THEMES } from './init'
import { renderDesign, THEME_DIRECTIONS } from './design'

const dirs: string[] = []
function tmp(): string {
  const dir = mkdtempSync(join(tmpdir(), 'elfui-design-'))
  dirs.push(dir)
  return dir
}
afterEach(() => {
  vi.restoreAllMocks()
  for (const d of dirs.splice(0)) rmSync(d, { recursive: true, force: true })
})
const quiet = () => vi.spyOn(console, 'log').mockImplementation(() => {})
const flags = ['--product', 'a match-scouting tool', '--audience', 'students in the stands, on phones', '--yes']

describe('elfui design', () => {
  it('writes DESIGN.md from flags following the guide template', async () => {
    const cwd = tmp()
    quiet()
    expect(await run(['design', ...flags, '--theme', 'nova', '--energy', '1', '--rhythm', '2', '--motion', '1', '--cwd', cwd])).toBe(0)
    const text = readFileSync(join(cwd, 'DESIGN.md'), 'utf8')
    expect(text).toContain('# Design direction')
    expect(text).toContain('Reading this as: a match-scouting tool for students in the stands, on phones, in a hard-edged engineering style.')
    expect(text).toContain('Dials: ENERGY 1 / RHYTHM 2 / MOTION 1')
    for (const label of ['- Theme: nova (', '- Accent moment: ', '- Glass: ', '- Typeface: ', '- Identity motif: ', '- Numbers: ']) expect(text).toContain(label)
    expect(text).toContain('0px corners')
    expect(text.endsWith('\n')).toBe(true)
  })

  it('defaults to the elf theme and dials of 1 with --yes', async () => {
    const cwd = tmp()
    quiet()
    await run(['design', ...flags, '--cwd', cwd])
    const text = readFileSync(join(cwd, 'DESIGN.md'), 'utf8')
    expect(text).toContain('Dials: ENERGY 1 / RHYTHM 1 / MOTION 1')
    expect(text).toContain('- Theme: elf (')
  })

  it('refuses to overwrite without --force and keeps the file', async () => {
    const cwd = tmp()
    writeFileSync(join(cwd, 'DESIGN.md'), 'mine\n')
    quiet()
    await expect(run(['design', ...flags, '--cwd', cwd])).rejects.toThrow('already exists')
    expect(readFileSync(join(cwd, 'DESIGN.md'), 'utf8')).toBe('mine\n')
    expect(await run(['design', ...flags, '--force', '--cwd', cwd])).toBe(0)
    expect(readFileSync(join(cwd, 'DESIGN.md'), 'utf8')).toContain('# Design direction')
  })

  it('writes nothing on --dry-run', async () => {
    const cwd = tmp()
    quiet()
    await run(['design', ...flags, '--dry-run', '--cwd', cwd])
    expect(() => readFileSync(join(cwd, 'DESIGN.md'))).toThrow()
  })

  it('needs a product and an audience when it cannot ask', async () => {
    const cwd = tmp()
    await expect(run(['design', '--yes', '--audience', 'a team', '--cwd', cwd])).rejects.toThrow('Missing --product')
    await expect(run(['design', '--yes', '--product', 'a tool', '--cwd', cwd])).rejects.toThrow('Missing --audience')
    await expect(run(['design', '--yes', '--product', ' ', '--audience', 'a team', '--cwd', cwd])).rejects.toThrow('cannot be empty')
  })

  it('rejects unknown themes, bad dials and unknown flags', async () => {
    const cwd = tmp()
    await expect(run(['design', ...flags, '--theme', 'neon', '--cwd', cwd])).rejects.toThrow('Unknown theme "neon"')
    await expect(run(['design', ...flags, '--energy', '4', '--cwd', cwd])).rejects.toThrow('--energy must be 1, 2 or 3')
    await expect(run(['design', ...flags, '--motion', 'high', '--cwd', cwd])).rejects.toThrow('--motion must be 1, 2 or 3')
    await expect(run(['design', ...flags, '--bogus', '--cwd', cwd])).rejects.toThrow('Unknown flag --bogus for "design"')
    await expect(run(['design', ...flags, '--registry', 'x', '--cwd', cwd])).rejects.toThrow('Unknown flag --registry for "design"')
  })

  it('accepts every documented design flag', () => {
    for (const f of ['product', 'audience', 'theme', 'energy', 'rhythm', 'motion', 'yes', 'force']) expect(COMMAND_FLAGS.design).toContain(f)
  })

  it('writes into the --cwd directory only, creating nothing else', async () => {
    const cwd = tmp()
    mkdirSync(join(cwd, 'sub'))
    quiet()
    await run(['design', ...flags, '--cwd', join(cwd, 'sub')])
    expect(readFileSync(join(cwd, 'sub/DESIGN.md'), 'utf8')).toContain('Design direction')
  })
})

describe('renderDesign', () => {
  const base = { product: 'p', audience: 'a', theme: 'elf', energy: 1, rhythm: 1, motion: 1 } as const

  it('has a direction for every theme', () => {
    expect(Object.keys(THEME_DIRECTIONS).sort()).toEqual([...THEMES].sort())
    for (const theme of THEMES) expect(renderDesign({ ...base, theme })).toContain(`- Theme: ${theme} (`)
  })

  it('changes the accent, glass and motion lines with the dials', () => {
    const calm = renderDesign(base)
    const bold = renderDesign({ ...base, energy: 3, rhythm: 3, motion: 3 })
    expect(calm).not.toEqual(bold)
    expect(calm).toContain('Nothing animates forever')
    expect(bold).toContain('Dials: ENERGY 3 / RHYTHM 3 / MOTION 3')
    expect(bold).toContain('off under reduced motion')
  })

  it('states whether the theme is dark or light', () => {
    expect(renderDesign({ ...base, theme: 'nova' })).toContain('it is dark')
    expect(renderDesign({ ...base, theme: 'woodelf' })).toContain('it is light')
  })
})

describe('elfui design corrections', () => {
  const add = (cwd: string, rule: string, reason: string) => run(['design', '--add-correction', rule, '--reason', reason, '--cwd', cwd])

  it('ends a generated DESIGN.md with the Corrections section', async () => {
    const cwd = tmp()
    quiet()
    await run(['design', ...flags, '--cwd', cwd])
    const text = readFileSync(join(cwd, 'DESIGN.md'), 'utf8')
    expect(text).toContain('\n## Corrections\n')
    expect(text).toContain('— because <reason>')
    expect(text.trimEnd().split('\n').at(-1)).toContain('--add-correction')
  })

  it('appends dated lines in order and keeps the rest of the file', async () => {
    const cwd = tmp()
    quiet()
    await run(['design', ...flags, '--cwd', cwd])
    expect(await add(cwd, 'Tables never wrap names', 'long names broke the row height')).toBe(0)
    expect(await add(cwd, 'Primary only on the save button.', 'two filled buttons confused testers')).toBe(0)
    const text = readFileSync(join(cwd, 'DESIGN.md'), 'utf8')
    expect(text).toContain('# Design direction')
    const lines = text.trimEnd().split('\n')
    expect(lines.at(-2)).toMatch(/^- \d{4}-\d{2}-\d{2}: Tables never wrap names — because long names broke the row height$/)
    expect(lines.at(-1)).toMatch(/^- \d{4}-\d{2}-\d{2}: Primary only on the save button — because two filled buttons confused testers$/)
    expect(text.match(/## Corrections/g)).toHaveLength(1)
  })

  it('creates the section when the file has none and keeps a section that follows', async () => {
    const cwd = tmp()
    quiet()
    writeFileSync(join(cwd, 'DESIGN.md'), '# Mine\n\n- Theme: elf\n')
    await add(cwd, 'No glass on tables', 'unreadable')
    expect(readFileSync(join(cwd, 'DESIGN.md'), 'utf8')).toMatch(/- Theme: elf\n\n## Corrections\n[\s\S]*\n\n- \d{4}-\d{2}-\d{2}: No glass on tables — because unreadable\n$/)
    writeFileSync(join(cwd, 'DESIGN.md'), '# Mine\n\n## Corrections\n\n- 2026-01-01: a — because b\n\n## Notes\n\nkeep\n')
    await add(cwd, 'c', 'd')
    const text = readFileSync(join(cwd, 'DESIGN.md'), 'utf8')
    expect(text).toMatch(/- 2026-01-01: a — because b\n- \d{4}-\d{2}-\d{2}: c — because d\n\n## Notes\n\nkeep\n$/)
  })

  it('refuses without a DESIGN.md, a rule or a reason', async () => {
    const cwd = tmp()
    await expect(add(cwd, 'rule', 'reason')).rejects.toThrow('does not exist')
    writeFileSync(join(cwd, 'DESIGN.md'), '# Mine\n')
    await expect(add(cwd, ' ', 'reason')).rejects.toThrow('cannot be empty')
    await expect(run(['design', '--add-correction', 'rule', '--cwd', cwd])).rejects.toThrow('Missing --reason')
    await expect(run(['design', '--reason', 'x', ...flags, '--cwd', cwd])).rejects.toThrow('belongs to --add-correction')
    expect(readFileSync(join(cwd, 'DESIGN.md'), 'utf8')).toBe('# Mine\n')
  })

  it('writes nothing on --dry-run and allows the flags', async () => {
    const cwd = tmp()
    quiet()
    writeFileSync(join(cwd, 'DESIGN.md'), '# Mine\n')
    await run(['design', '--add-correction', 'a', '--reason', 'b', '--dry-run', '--cwd', cwd])
    expect(readFileSync(join(cwd, 'DESIGN.md'), 'utf8')).toBe('# Mine\n')
    for (const f of ['add-correction', 'reason']) expect(COMMAND_FLAGS.design).toContain(f)
  })
})
