import { mkdirSync, mkdtempSync, readFileSync, rmSync, symlinkSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { dirname, join } from 'node:path'
import { afterAll, afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import * as compiler from 'vue/compiler-sfc'
import { nuxtName } from '../lib/components'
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

  it.each(CASES)('%s: the Vue parser and the fallback scanner agree', (_, bad, good) => {
    for (const source of [...bad, ...good]) {
      const parsed = auditSource(source, 'x.vue', { compiler })
      expect(parsed.every(f => f.parser === 'vue'), source).toBe(true)
      expect(parsed.map(f => [f.rule, f.line]), source).toEqual(auditSource(source, 'x.vue').map(f => [f.rule, f.line]))
    }
  })

  it.each([['fallback', null], ['vue', compiler]])('counts glow per v-if branch and reads v-bind objects (%s)', (_, used) => {
    const found = (body: string) => auditSource(t(body), 'x.vue', { compiler: used }).map(f => f.rule)
    expect(found('<ElfButton v-if="a" glow /><!-- or --><ElfButton v-else-if="b" glow /><div v-else><ElfButton glow /></div>')).toEqual([])
    expect(found('<ElfButton v-if="a" glow /><div v-else><ElfButton glow /><ElfButton glow /></div>')).toEqual(['glow-count'])
    expect(found('<ElfButton v-if="a" glow /><ElfButton v-if="b" glow />')).toEqual(['glow-count'])
    expect(found('<ElfButton v-if="a" glow /><p /><ElfButton glow />')).toEqual(['glow-count'])
    expect(found('<ElfButton v-for="x in xs" :key="x" glow />')).toEqual([])
    expect(found('<ElfCard v-bind="{ glass: true }"><ElfBadge v-bind="{ glass }" /></ElfCard>')).toEqual(['glass-on-glass'])
    expect(found('<ElfCard glass><ElfBadge v-bind="{ glass: false }" /></ElfCard>')).toEqual([])
    expect(found('<div v-bind="{ class: \'dark:p-2\' }" />')).toEqual(['dark-variant'])
    expect(found('<div :class="[\'dark:p-2\', x]" />')).toEqual(['dark-variant'])
  })

  it('names components the way Nuxt does', () => {
    expect(['base/form/FormButton.vue', 'base/foo-bar.vue', 'card/index.vue', 'Map.client.vue'].map(nuxtName)).toEqual(['BaseFormButton', 'BaseFooBar', 'Card', 'Map'])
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

  /** A project that has `vue` installed. */
  function vueProject(files: Record<string, string>): string {
    const dir = project(files)
    mkdirSync(join(dir, 'node_modules'))
    symlinkSync(join(import.meta.dirname, '../../node_modules/vue'), join(dir, 'node_modules/vue'), 'dir')
    return dir
  }

  async function audit(dir: string, ...args: string[]) {
    const out: string[] = []
    const spy = vi.spyOn(console, 'log').mockImplementation(m => void out.push(String(m)))
    const code = await run(['audit', ...args, '--cwd', dir])
    spy.mockRestore()
    return { code, out: out.join('\n') }
  }

  beforeEach(() => vi.spyOn(console, 'warn').mockImplementation(() => {}))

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
    expect(JSON.parse(r.out)).toEqual([{ file: 'A.vue', line: 2, rule: 'dark-variant', severity: 'error', message: expect.any(String), fixable: false, parser: 'fallback' }])
  })

  it('rejects a missing path and an unknown flag', async () => {
    const dir = project({ 'a.txt': '' })
    await expect(audit(dir, 'nope')).rejects.toThrow('No such file')
    await expect(audit(dir, 'a.txt')).rejects.toThrow('Not a .vue file')
    await expect(audit(dir, '--fox')).rejects.toThrow('Unknown flag')
  })

  it('uses the project parser when vue is installed', async () => {
    const r = await audit(vueProject({ 'A.vue': error }), '--json')
    expect(JSON.parse(r.out)).toEqual([expect.objectContaining({ parser: 'vue', fixable: true })])
    expect((await audit(vueProject({ 'A.vue': error }))).out).toContain('1 finding fixable with --fix.')
  })

  const imports = (...names: string[]) => s(names.map(n => `import ${n} from './${n}.vue'`).join('\n'))

  it('sees glass through a relative import and through a slot', async () => {
    const dir = vueProject({
      'Page.vue': `${imports('Inner', 'Panel', 'Modal')}${t('<ElfCard glass>\n    <Inner />\n  </ElfCard>\n  <Panel>\n    <ElfBadge glass />\n    <Inner />\n    <template #title><ElfBadge glass /></template>\n  </Panel>\n  <ElfCard glass><Modal /></ElfCard>')}`,
      'Inner.vue': t('<ElfCard glass />'),
      'Panel.vue': t('<ElfCard glass><slot /></ElfCard><slot name="title" />'),
      'Modal.vue': t('<ElfDialogContent glass />'),
    })
    const found = JSON.parse((await audit(dir, '--json', 'Page.vue')).out) as { line: number, message: string, fixable: boolean }[]
    expect(found.map(f => [f.line, f.fixable])).toEqual([[8, false], [11, true], [12, false]])
    expect(found[0]!.message).toContain('Inner.vue')
    expect(found[1]!.message).toContain('Panel.vue')
  })

  it('resolves Nuxt auto-imported components', async () => {
    const dir = vueProject({
      'nuxt.config.ts': '',
      'app/components/base/Panel.vue': t('<ElfCard glass />'),
      'app/pages/index.vue': t('<ElfCard glass><LazyBasePanel /></ElfCard>'),
    })
    expect((await audit(dir)).out).toContain('Panel.vue has glass')
  })

  it('survives import cycles and self-imports', async () => {
    const dir = vueProject({
      'A.vue': `${imports('A', 'B')}${t('<ElfCard glass><B /><A /></ElfCard>')}`,
      'B.vue': `${imports('A')}${t('<ElfCard glass><A /></ElfCard>')}`,
    })
    expect((await audit(dir)).out).toContain('2 errors')
  })

  const broken = [
    '<template>',
    '  <ElfCard glass>',
    '    <ElfBadge',
    '      glass',
    '      variant="soft">a</ElfBadge>',
    '    <ElfGradientText animate>b</ElfGradientText>',
    '    <div class="dark:a p-2  dark:b md:dark:c   m-1 dark:d" :class="\'dark:e\'" />',
    '    <p class="dark:x dark:y">c</p>',
    '    <!-- elfui-audit-disable-next-line dark-variant -->',
    '    <p class="dark:keep" />',
    '  </ElfCard>',
    '</template>',
    '',
  ].join('\r\n')
  const repaired = broken
    .replace('\r\n      glass', '')
    .replace('animate>', 'animate="once">')
    .replace('"dark:a p-2  dark:b md:dark:c   m-1 dark:d"', '"p-2   m-1"')
    .replace('"dark:x dark:y"', '""')

  it('--fix edits only what it reports as fixable, once', async () => {
    const dir = vueProject({ 'A.vue': broken })
    const read = () => readFileSync(join(dir, 'A.vue'), 'utf8')

    const preview = await audit(dir, '--fix', '--dry-run')
    expect(preview.out).toContain('would fix A.vue:3  glass-on-glass')
    expect(preview.out).toContain('+     <ElfGradientText animate="once">')
    expect(read()).toBe(broken)

    const first = await audit(dir, '--fix')
    expect(read()).toBe(repaired)
    expect(first.out).toContain('fixed A.vue:6  gradient-text-loop')
    expect(first.out).toContain('1 error, 0 warnings: FAIL')
    expect(first.code).toBe(1)

    expect((await audit(dir, '--fix')).out).not.toContain('fixed')
    expect(read()).toBe(repaired)
  })

  it('--fix leaves bindings and unsure glass alone, and unparsable files untouched', async () => {
    const files = {
      'A.vue': t('<ElfCard :glass="on"><ElfBadge glass /></ElfCard><ElfCard glass><ElfBadge :glass="true" /></ElfCard>'),
      'B.vue': '<template><div class="dark:p-2" class="x"></template>\n',
    }
    const dir = vueProject(files)
    expect((await audit(dir, '--fix')).code).toBe(1)
    for (const [name, content] of Object.entries(files)) expect(readFileSync(join(dir, name), 'utf8')).toBe(content)
    expect(console.warn).toHaveBeenCalledWith(expect.stringContaining('1 file not parsed'))
  })

  it('--fix is refused without the Vue parser', async () => {
    const dir = project({ 'A.vue': error })
    vi.spyOn(console, 'warn').mockImplementation(() => {})
    await expect(audit(dir, '--fix')).rejects.toThrow('needs the Vue parser')
    expect(readFileSync(join(dir, 'A.vue'), 'utf8')).toBe(error)
  })
})
