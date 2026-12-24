import { resolve } from 'node:path'
import { add } from './commands/add'
import { audit } from './commands/audit'
import { design } from './commands/design'
import { diff } from './commands/diff'
import { init } from './commands/init'
import { list } from './commands/list'
import { flagString, parseArgs } from './lib/args'
import { c, CliError } from './lib/log'

declare const __ELFUI_VERSION__: string | undefined

export const VERSION = typeof __ELFUI_VERSION__ === 'string' ? __ELFUI_VERSION__ : '0.0.0-dev'

export const HELP = `${c.bold('elfui')} ${VERSION}: set up ElfUI and copy its components into your project.

${c.bold('Usage')}
  elfui <command> [options]            (installed bin; or: bunx @xouyi/elfui <command>)

${c.bold('Commands')}
  init                  Install @xouyi/elfui + Tailwind CSS v4, patch your Nuxt or Vite config and main CSS (safe to re-run)
  add <component...>    Copy components (and what they depend on) from the registry into your project
  design                Write a DESIGN.md (product, audience, theme and three dials) that people and AI agents read before building
  list                  Show every component in the registry
  diff <component...>   Compare your local copy of a component with the registry version
  audit [paths...]      Scan .vue files for AI-slop tells (default path: the current directory); exits 1 on errors

${c.bold('Options')}
  --theme <name>  init, design: theme to configure (default: elf; see elfui docs for the list)
  --product <text>         design: what the product is ("a field inspection tool")
  --audience <text>        design: who uses it and where ("building surveyors, on phones")
  --energy|--rhythm|--motion <1-3>  design: the three dials (default 1)
  --force                  design: replace an existing DESIGN.md
  --add-correction <rule> --reason <why>  design: append a dated line to the Corrections section of DESIGN.md
  --path <dir>             add/diff: components directory below src (default: components/ui)
  --overwrite              add: replace files that differ from the registry
  --registry <url|dir>     Registry base URL or local directory (env: ELFUI_REGISTRY)
                           default: https://xouyi.github.io/elfUI/r/
  --no-install             Do not run the package manager
  --dry-run                Print what would change without writing files
  --cwd <dir>              Run as if started in <dir>
  --json                   list, audit: machine-readable output
  --strict                 audit: fail on warnings too
  --fix                    audit: repair what is safe to repair (needs the project's vue; preview with --dry-run)
  -y, --yes                Accept defaults, never prompt
  -v, --version            Print the version
  -h, --help               Print this help

${c.bold('Examples')}
  bunx @xouyi/elfui@latest init --theme nova --yes
  bunx @xouyi/elfui design --product "a field inspection tool" --audience "building surveyors" --theme nova --yes
  bunx @xouyi/elfui add button dialog
  bunx @xouyi/elfui add field --path components/ui --overwrite
  bunx @xouyi/elfui diff button
  elfui list --registry ./registry/r
  bunx @xouyi/elfui audit app --strict
  bunx @xouyi/elfui audit app --fix --dry-run

${c.bold('Docs')}  https://xouyi.github.io/elfUI/docs/getting-started/cli`

/** Flags each command reads (`help` and `version` are handled before the command runs). A flag outside the set is an error, so a typo never passes silently. */
export const COMMAND_FLAGS: Record<string, readonly string[]> = {
  init: ['theme', 'yes', 'no-install', 'dry-run', 'cwd'],
  add: ['path', 'overwrite', 'registry', 'no-install', 'dry-run', 'yes', 'cwd'],
  design: ['product', 'audience', 'theme', 'energy', 'rhythm', 'motion', 'yes', 'force', 'add-correction', 'reason', 'dry-run', 'cwd'],
  list: ['registry', 'json', 'cwd'],
  diff: ['path', 'registry', 'dry-run', 'cwd'],
  audit: ['strict', 'json', 'fix', 'dry-run', 'cwd'],
}

function assertKnownFlags(command: string, flags: Record<string, unknown>): void {
  const allowed = COMMAND_FLAGS[command]
  if (!allowed) return
  for (const name of Object.keys(flags)) {
    if (name === 'help' || name === 'version' || allowed.includes(name)) continue
    throw new CliError(`Unknown flag --${name} for "${command}". Allowed: ${allowed.map(f => `--${f}`).join(', ')}.`)
  }
}

export async function run(argv: string[]): Promise<number> {
  const args = parseArgs(argv)
  if (args.flags.version) {
    console.log(VERSION)
    return 0
  }
  if (args.flags.help || !args.command || args.command === 'help') {
    console.log(HELP)
    return args.command || args.flags.help ? 0 : 1
  }
  assertKnownFlags(args.command, args.flags)
  const ctx = { cwd: resolve(flagString(args.flags, 'cwd') ?? process.cwd()), dryRun: args.flags['dry-run'] === true }
  switch (args.command) {
    case 'init': return init(args, ctx)
    case 'add': return add(args, ctx)
    case 'design': return design(args, ctx)
    case 'list': return list(args)
    case 'diff': return diff(args, ctx)
    case 'audit': return audit(args, ctx)
    default:
      throw new CliError(`Unknown command "${args.command}". Run \`elfui --help\` for usage.`)
  }
}
