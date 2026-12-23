import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { dirname, join } from 'node:path'
import { afterAll, afterEach, describe, expect, it, vi } from 'vitest'
import { run } from '../run'
import { auditSource, RULES } from './audit'

const t = (body: string) => `<template>\n  ${body}\n</template>\n`
const s = (body: string) => `<script setup lang="ts">\n${body}\n</script>\n`
const rules = (source: string) => auditSource(source, 'x.vue').map(f => f.rule)

/** [rule, sources that must be reported, sources that must not] */
const CASES: [string, string[], string[]][] = [
  ['glass-on-glass', [
    t('<ElfCard glass><ElfBadge glass>a</ElfBadge></ElfCard>'),
    t('<elf-card :glass="on"><div><div data-glass /></div></elf-card>'),
    t('<div :class="glassClasses"><ElfButton glass /></div>'),
    t('<ElfDialogContent glass><ElfButton glass /></ElfDialogContent>'),
  ], [
    t('<ElfCard glass /><ElfCard glass><br></ElfCard><ElfBadge glass />'),
    t('<ElfCard glass><ElfButton :glass="false" /></ElfCard>'),
    t('<ElfCard glass><ElfPopover><ElfPopoverContent glass /></ElfPopover></ElfCard>'),
    t('<ElfCard glass><!-- <ElfBadge glass /> --></ElfCard>'),
  ]],
  ['glow-count', [t('<ElfButton glow /><elf-button :glow="true" />')], [t('<ElfButton glow /><ElfButton :glow="false" />')]],
  ['gradient-text-loop', [
    t('<ElfGradientText animate>a</ElfGradientText>'),
    t('<elf-gradient-text :animate="true">a</elf-gradient-text>'),
  ], [
    t('<ElfGradientText animate="once">a</ElfGradientText><ElfGradientText :animate="false" />'),
  ]],
  ['hard-coded-color', [
    t('<div class="bg-[#fff]" />'),
    t('<div :class="on ? \'text-zinc-400\' : \'\'" />'),
    t('<div style="color: rgb(0, 0, 0)" />'),
    t('<ElfCard content-class="border-violet-500/40" />'),
    `${t('<div />')}<style scoped>\n.a { color: oklch(0.5 0.1 20); }\n</style>\n`,
    s('const tone = \'hover:bg-violet-500\''),
  ], [
    t('<a href="#add" class="bg-primary text-(--elf-primary) bg-[oklch(from_var(--elf-primary)_l_c_h)]">#123</a>'),
    `${t('<div />')}<style>\n#add, a:hover #bed { color: var(--elf-primary); }\n/* #fff */\n</style>\n`,
    s('const series = [\'#ff0000\'] // was bg-red-500'),
  ]],
  ['dark-variant', [t('<div class="p-2 dark:bg-muted" />'), t('<div class="md:dark:p-2" />'), s('const x = \'dark:p-2\'')], [
    t('<div class="bg-muted" :class="{ dark: on }">dark: a word</div>'),
    s('const theme = { dark: true } // dark:p-2'),
  ]],
  ['emoji-in-template', [t('<p>Ship it 🚀</p>'), t('<ElfButton aria-label="✅ Done" />')], [t('<p>© 2026 → next… <!-- 🚀 --></p>')]],
  ['stat-trend-without-hint', [
    t('<ElfStatCard label="a" trend="+1%" />'),
    t('<elf-stat-card :trend="x"></elf-stat-card>'),
  ], [
    t('<ElfStatCard trend="+1%" hint="vs last week" />'),
    t('<ElfStatCard trend="+1%"><template #hint>vs May</template></ElfStatCard>'),
    t('<ElfStatCard value="3" />'),
  ]],
  ['stock-ai-icon', [
    s('import { Check, Sparkles as Magic } from \'@lucide/vue\''),
    t('<Icon name="lucide:wand-sparkles" />'),
  ], [
    s('import { Check, Star } from \'@lucide/vue\'\nimport { Bot } from \'./models\''),
  ]],
  ['fake-person-placeholder', [t('<ElfInput placeholder="John Doe" />'), s('const to = \'jane.smith@example.com\''), t('<p>Acme Inc</p>')], [
    t('<ElfInput placeholder="Your name" />'),
    s('// like John Doe\nconst a = 1'),
  ]],
]

describe('audit rules', () => {
  it('has a case for every rule', () => {
    expect(CASES.map(c => c[0]).sort()).toEqual(RULES.map(r => r.id).sort())
  })

  it.each(CASES)('%s', (rule, bad, good) => {
    for (const source of bad) expect(rules(source), source).toContain(rule)
    for (const source of good) expect(rules(source), source).not.toContain(rule)
  })

  it('reports the line of the match', () => {
    const source = `${s('const a = 1')}<template>\n  <div\n    class="dark:p-2"\n  />\n</template>\n`
    expect(auditSource(source, 'x.vue')).toEqual([expect.objectContaining({ file: 'x.vue', line: 6, severity: 'error' })])
  })

  it('honours the disable comment for that rule on the next line only', () => {
    const off = '<!-- elfui-audit-disable-next-line dark-variant -->'
    expect(rules(t(`${off}\n  <div class="dark:p-2" />`))).toEqual([])
    expect(rules(t(`${off}\n  <div\n    class="dark:p-2" />`))).toEqual([])
    expect(rules(t(`${off}\n\n  <div class="dark:p-2" />`))).toEqual(['dark-variant'])
    expect(rules(t(`${off}\n  <div class="dark:text-white" />`))).toEqual(['hard-coded-color'])
    expect(rules(s('// elfui-audit-disable-next-line dark-variant\nconst x = \'dark:p-2\''))).toEqual([])
  })
})

describe('elfui audit', () => {
  const dirs: string[] = []
  function project(files: Record<string, string>): string {
    const dir = mkdtempSync(join(tmpdir(), 'elfui-audit-'))
    dirs.push(dir)
    for (const [path, content] of Object.entries(files)) {
      mkdirSync(dirname(join(dir, path)), { recursive: true })
      writeFileSync(join(dir, path), content)
    }
    return dir
  }
  afterEach(() => vi.restoreAllMocks())
  afterAll(() => dirs.forEach(dir => rmSync(dir, { recursive: true, force: true })))

  async function audit(dir: string, ...args: string[]) {
    const out: string[] = []
    vi.spyOn(console, 'log').mockImplementation(m => void out.push(String(m)))
    const code = await run(['audit', ...args, '--cwd', dir])
    vi.restoreAllMocks()
    return { code, out: out.join('\n') }
  }

  const error = t('<div class="dark:p-2" />')
  const warning = t('<p>🚀</p>')

  it('passes a clean tree and skips build output and dot-directories', async () => {
    const dir = project({ 'A.vue': t('<p>ok</p>'), 'node_modules/B.vue': error, 'dist/C.vue': error, '.nuxt/D.vue': error, '.output/E.vue': error })
    expect(await audit(dir)).toEqual({ code: 0, out: '1 file, 0 errors, 0 warnings: PASS' })
  })

  it('fails on errors, and on warnings only with --strict', async () => {
    const dir = project({ 'src/Bad.vue': error, 'warn/Warn.vue': warning })
    const all = await audit(dir)
    expect(all.code).toBe(1)
    expect(all.out).toContain('src/Bad.vue')
    expect(all.out).toContain('1 error, 1 warning: FAIL')
    expect((await audit(dir, 'warn')).code).toBe(0)
    expect((await audit(dir, '--strict', 'warn/Warn.vue')).code).toBe(1)
  })

  it('prints JSON with --json', async () => {
    const r = await audit(project({ 'A.vue': error }), '--json')
    expect(r.code).toBe(1)
    expect(JSON.parse(r.out)).toEqual([{ file: 'A.vue', line: 2, rule: 'dark-variant', severity: 'error', message: expect.any(String) }])
  })

  it('rejects a missing path and an unknown flag', async () => {
    const dir = project({ 'a.txt': '' })
    await expect(audit(dir, 'nope')).rejects.toThrow('No such file')
    await expect(audit(dir, 'a.txt')).rejects.toThrow('Not a .vue file')
    await expect(audit(dir, '--fix')).rejects.toThrow('Unknown flag')
  })
})
