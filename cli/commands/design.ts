import { existsSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { flagString } from '../lib/args'
import type { ParsedArgs } from '../lib/args'
import { rel, writeFile } from '../lib/fsx'
import type { Ctx } from '../lib/fsx'
import { c, CliError, log } from '../lib/log'
import { ask, isInteractive } from '../lib/prompt'
import { THEMES } from './init'

type Theme = typeof THEMES[number]
type Dial = 1 | 2 | 3

/** What each theme is for. Mirrors the "Pick a theme for a reason" table of the anti-slop guide. */
interface ThemeDirection {
  /** Completes "in a ... style" in the first line. */
  style: string
  /** Why a product would choose the theme. */
  reason: string
  /** The visual detail that makes the theme recognisable. */
  motif: string
  dark: boolean
}

export const THEME_DIRECTIONS: Record<Theme, ThemeDirection> = {
  elf: { style: 'violet-on-black, soft-cornered', reason: 'the ElfUI brand: black with a violet accent and a soft radius', motif: 'the soft corners and the single violet accent', dark: true },
  nova: { style: 'hard-edged engineering', reason: 'sharp 0px corners and gold on obsidian suit dense data and a hard-edged identity', motif: 'the 0px corners and gold rules between sections', dark: true },
  woodelf: { style: 'calm, content-first', reason: 'white with forest green keeps the content in front for reading and learning', motif: 'generous white space and one forest-green accent', dark: false },
  darkelf: { style: 'monochrome, developer-tool', reason: 'a monochrome palette lets the content carry all the colour', motif: 'the white primary on black and nothing else', dark: true },
  seaelf: { style: 'calm business', reason: 'white with sea blue is quiet enough for forms and long sessions', motif: 'the sea-blue accent on white surfaces', dark: false },
  moonelf: { style: 'night-time, easy on the eyes', reason: 'near-black with moonlit blue suits monitoring and long reading sessions', motif: 'the moonlit-blue accent on near-black', dark: true },
  sunelf: { style: 'warm, consumer', reason: 'cream with orange and gold feels warm for everyday consumer use', motif: 'the cream surfaces with an orange accent', dark: false },
  snowelf: { style: 'light and friendly', reason: 'snow white with icy blue and a round 1rem radius keeps onboarding approachable', motif: 'the round corners and the icy-blue accent', dark: false },
  vampirelf: { style: 'bold, editorial', reason: 'pitch black with blood red gives media and games a strong voice', motif: 'the blood-red accent on pitch black', dark: true },
  highelf: { style: 'playful', reason: 'an indigo night with teal and magenta suits communities and events', motif: 'the teal and magenta accents on indigo', dark: true },
  forestelf: { style: 'terminal, operations', reason: 'green-black with emerald reads like a terminal and suits finance and operations tools', motif: 'the emerald accent on green-black', dark: true },
  bloomelf: { style: 'warm and soft', reason: 'blush white with rose feels welcoming for lifestyle, wellness and shops', motif: 'the rose accent and the soft round corners', dark: false },
  scrollelf: { style: 'bookish, long-form', reason: 'warm paper with ink brown and serif headings is made for long reading', motif: 'the paper surface and the serif headings', dark: false },
}

const ACCENT: Record<Dial, string> = {
  1: 'the primary colour marks the one next step on each screen. Everything else is neutral.',
  2: 'the primary colour marks the next step, plus one brand moment per page.',
  3: 'the primary colour is part of the brand: large type and imagery may carry it, and the next step still gets the only filled button.',
}

const GLASS: Record<Dial, string> = {
  1: 'none by default. Use it only for a layer that floats over real content (a toolbar over a map, a dialog over a page), one layer at a time.',
  2: 'only the floating layer over real content (headers, toolbars, menus, dialogs), one layer at a time.',
  3: 'the floating layer over imagery or video, one layer at a time. Never on long reading surfaces.',
}

const MOTION: Record<Dial, string> = {
  1: 'state changes only',
  2: 'transitions between views and one reveal per page',
  3: 'choreographed scroll and scene motion, always off under reduced motion',
}

function parseDial(name: string, raw: string | undefined): Dial | undefined {
  if (raw === undefined) return undefined
  if (!/^[123]$/.test(raw)) throw new CliError(`--${name} must be 1, 2 or 3 (got "${raw}").`)
  return Number(raw) as Dial
}

/** Collapses whitespace so one answer is one line, and strips a trailing period. */
function clean(text: string): string {
  return text.replaceAll(/\s+/g, ' ').trim().replace(/[.\s]+$/, '')
}

const CORRECTIONS_HEADING = '## Corrections'

/** Closing section of every generated DESIGN.md: explains the convention so agents follow what reviewers corrected. */
const CORRECTIONS_SECTION = `${CORRECTIONS_HEADING}

When a reviewer corrects a design decision, add a dated line below: "- YYYY-MM-DD: <rule> — because <reason>".
Agents read this section first and follow every line. Add one with \`elfui design --add-correction "<rule>" --reason "<why>"\`.`

export interface DesignAnswers {
  product: string
  audience: string
  theme: Theme
  energy: Dial
  rhythm: Dial
  motion: Dial
}

/** Renders the DESIGN.md text. The structure follows the template of the anti-slop guide. */
export function renderDesign(a: DesignAnswers): string {
  const d = THEME_DIRECTIONS[a.theme]
  const mode = d.dark ? 'dark, so it suits dim rooms and long sessions' : 'light, so it suits bright rooms and content you read'
  return `${[
    '# Design direction',
    '',
    `Reading this as: ${a.product} for ${a.audience}, in a ${d.style} style.`,
    `Dials: ENERGY ${a.energy} / RHYTHM ${a.rhythm} / MOTION ${a.motion}`,
    '',
    `- Theme: ${a.theme} (${d.reason}; it is ${mode}).`,
    `- Accent moment: ${ACCENT[a.energy]}`,
    `- Glass: ${GLASS[a.energy]}`,
    '- Typeface: the theme default, chosen for legibility. Change it only for a written reason.',
    `- Identity motif: ${d.motif}. ${a.rhythm === 1 ? 'Sections follow one uniform rhythm.' : a.rhythm === 2 ? 'Sections stay consistent with a few deliberate breaks.' : 'Sections vary on purpose: asymmetric and mixed compositions.'}`,
    `- Motion: ${MOTION[a.motion]}. Nothing animates forever.`,
    '- Numbers: every figure comes from a real source and names its period. Empty screens say what to do first.',
    '',
    CORRECTIONS_SECTION,
  ].join('\n')}\n`
}

/** Formats one dated correction line. */
export function renderCorrection(rule: string, reason: string, date = new Date()): string {
  return `- ${date.toISOString().slice(0, 10)}: ${rule} — because ${reason}`
}

/** Appends a correction line to the Corrections section of a DESIGN.md text, creating the section when it is missing. */
export function appendCorrection(text: string, line: string): string {
  const lines = text.replace(/\n+$/, '').split('\n')
  const start = lines.findIndex(l => l.trim().toLowerCase() === CORRECTIONS_HEADING.toLowerCase())
  if (start === -1) return `${lines.join('\n')}\n\n${CORRECTIONS_SECTION}\n\n${line}\n`
  let end = lines.length
  for (let i = start + 1; i < lines.length; i++) {
    if (/^#{1,2}\s/.test(lines[i]!)) {
      end = i
      break
    }
  }
  let last = end - 1
  while (last > start && lines[last]!.trim() === '') last--
  const needsGap = !lines[last]!.startsWith('- ')
  const before = lines.slice(0, last + 1)
  if (needsGap) before.push('')
  before.push(line)
  const after = lines.slice(end)
  return `${[...before, ...(after.length ? ['', ...after] : [])].join('\n')}\n`
}

function addCorrection(args: ParsedArgs, ctx: Ctx): number {
  const file = join(ctx.cwd, 'DESIGN.md')
  const rule = clean(flagString(args.flags, 'add-correction') ?? '')
  const reason = clean(flagString(args.flags, 'reason') ?? '')
  if (!rule) throw new CliError('--add-correction cannot be empty. Pass the rule, for example --add-correction "Tables never wrap names" --reason "long names broke the layout".')
  if (!reason) throw new CliError('Missing --reason. A correction needs the reason it exists: --reason "<why>".')
  if (!existsSync(file)) throw new CliError(`${rel(ctx, file)} does not exist. Run \`elfui design\` first, then record corrections.`)
  const line = renderCorrection(rule, reason)
  writeFile(ctx, file, appendCorrection(readFileSync(file, 'utf8'), line), 'update')
  log.info(`Recorded: ${line.slice(2)}`)
  return 0
}

async function required(flag: string, value: string | undefined, question: string, interactive: boolean): Promise<string> {
  const given = value === undefined ? '' : clean(value)
  if (given) return given
  if (value !== undefined) throw new CliError(`--${flag} cannot be empty.`)
  if (!interactive) throw new CliError(`Missing --${flag}. Pass it as a flag, or run \`elfui design\` in a terminal to be asked.`)
  const answer = clean(await ask(question, ''))
  if (!answer) throw new CliError(`${flag[0]!.toUpperCase()}${flag.slice(1)} is required.`)
  return answer
}

export async function design(args: ParsedArgs, ctx: Ctx): Promise<number> {
  if (args.flags['add-correction'] !== undefined) return addCorrection(args, ctx)
  if (args.flags.reason !== undefined) throw new CliError('--reason belongs to --add-correction.')
  const file = join(ctx.cwd, 'DESIGN.md')
  const force = args.flags.force === true
  if (existsSync(file) && !force) throw new CliError(`${rel(ctx, file)} already exists. Edit it by hand, or pass --force to replace it.`)

  const yes = args.flags.yes === true
  const interactive = !yes && isInteractive()

  const theme = flagString(args.flags, 'theme')
  if (theme !== undefined && !(THEMES as readonly string[]).includes(theme)) throw new CliError(`Unknown theme "${theme}". Choose one of: ${THEMES.join(', ')}.`)
  const dials = {
    energy: parseDial('energy', flagString(args.flags, 'energy')),
    rhythm: parseDial('rhythm', flagString(args.flags, 'rhythm')),
    motion: parseDial('motion', flagString(args.flags, 'motion')),
  }

  const product = await required('product', flagString(args.flags, 'product'), 'What is the product? (for example: a field inspection tool)', interactive)
  const audience = await required('audience', flagString(args.flags, 'audience'), 'Who uses it, and where? (for example: building surveyors, on phones)', interactive)

  let chosen = theme as Theme | undefined
  if (!chosen) {
    chosen = interactive ? await ask(`Theme (${THEMES.join('/')})`, 'elf') as Theme : 'elf'
    if (!(THEMES as readonly string[]).includes(chosen)) throw new CliError(`Unknown theme "${chosen}". Choose one of: ${THEMES.join(', ')}.`)
  }
  async function dial(name: 'energy' | 'rhythm' | 'motion', question: string): Promise<Dial> {
    const given = dials[name]
    if (given) return given
    if (!interactive) return 1
    return parseDial(name, await ask(question, '1')) ?? 1
  }
  const energy = await dial('energy', 'Energy, how hard a screen says hello: 1 calm, 2 balanced, 3 bold')
  const rhythm = await dial('rhythm', 'Rhythm, how much sections differ: 1 uniform, 2 a few breaks, 3 asymmetric')
  const motion = await dial('motion', 'Motion, how much moves: 1 state changes only, 2 transitions, 3 choreographed')

  const text = renderDesign({ product, audience, theme: chosen, energy, rhythm, motion })
  writeFile(ctx, file, text, existsSync(file) ? 'update' : 'create')
  log.info(`\nTell your agent to read ${c.bold('DESIGN.md')} before it builds. Review the lines and rewrite any reason that is not true for your product.`)
  return 0
}
