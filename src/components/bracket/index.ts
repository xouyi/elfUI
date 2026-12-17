import type { VariantProps } from 'class-variance-authority'
import type { HTMLAttributes } from 'vue'
import { cva } from 'class-variance-authority'

export { default as Bracket } from './Bracket.vue'

export const bracketMatchVariants = cva(
  'w-44 shrink-0 divide-y overflow-hidden rounded-lg divide-border border bg-card text-sm outline-none focus-visible:ring-3 focus-visible:ring-ring/50 motion-safe:transition-colors motion-safe:duration-(--elf-duration-fast) motion-safe:ease-(--elf-ease-out) forced-colors:border-[CanvasText]',
  {
    variants: {
      highlighted: {
        true: 'border-primary forced-colors:border-[Highlight]',
        false: 'border-border',
      },
    },
    defaultVariants: {
      highlighted: false,
    },
  },
)

export const bracketParticipantVariants = cva(
  'flex w-full items-baseline gap-2 px-2.5 py-1.5 text-start',
  {
    variants: {
      state: {
        winner: 'font-semibold text-foreground',
        loser: 'text-muted-foreground',
        open: 'text-foreground',
        empty: 'text-muted-foreground italic',
      },
      highlighted: {
        true: 'bg-primary/10',
        false: '',
      },
    },
    defaultVariants: {
      state: 'open',
      highlighted: false,
    },
  },
)

export type BracketMatchVariants = VariantProps<typeof bracketMatchVariants>
export type BracketParticipantVariants = VariantProps<typeof bracketParticipantVariants>

export type BracketId = string | number

export interface BracketParticipant {
  /** Unique identifier; `v-model:highlight` and `winner` refer to it. */
  id: BracketId
  /** Name shown and announced. */
  name: string
  /** Seed shown before the name. */
  seed?: number
}

export interface BracketMatch {
  /** The two sides. `null` is a side that is not known yet, or the empty side of a bye when `bye` is set. */
  participants: [BracketParticipant | null, BracketParticipant | null]
  /** Scores in the order of `participants`. Leave them out (or `null`) while the match is not played. */
  scores?: [number | null | undefined, number | null | undefined]
  /** Id of the winner. Optional: when both scores are numbers and differ, the higher score wins. Use it for walkovers and shoot-outs. */
  winner?: BracketId | null
  /** The match has no opponent: the present participant advances and the empty side reads "Bye". */
  bye?: boolean
}

export interface BracketRound {
  /** Replaces the locale name ("Final", "Semi-finals", "Round 2"). */
  title?: string
  matches: BracketMatch[]
}

export interface BracketProps {
  /** Rounds of a single elimination bracket, or the winners bracket of a double one, in playing order. */
  rounds: BracketRound[]
  /** `double` also shows `losers` and `final`. */
  type?: 'single' | 'double'
  /** Rounds of the losers bracket (double elimination). */
  losers?: BracketRound[]
  /** The grand final (double elimination): one round, with two matches when there is a reset. */
  final?: BracketRound
  /** Accessible name of the bracket and its scrollable region ("Spring cup bracket"). Defaults to the locale message. */
  label?: string
  /** Extra classes for the scroll area, merged with the base classes through `cn()`. */
  class?: HTMLAttributes['class']
}

export type BracketMatchState = 'played' | 'unplayed' | 'bye' | 'pending'

export interface BracketMatchResolved {
  /** Index (0 or 1) of the winning side, `null` while there is none (not played, pending or a draw). */
  winner: 0 | 1 | null
  /** `bye`: one side advances without playing. `pending`: a side is not known yet. `unplayed`: both known, no result. */
  state: BracketMatchState
  /** The scores that are numbers, `null` where there is none. */
  scores: [number | null, number | null]
}

/** Works out the winner and the state of a match without inventing a result: no scores means `unplayed`, never 0 to 0. */
export function resolveMatch(match: BracketMatch): BracketMatchResolved {
  const [a, b] = match.participants
  const num = (n: number | null | undefined) => (typeof n === 'number' && Number.isFinite(n) ? n : null)
  const scores: [number | null, number | null] = [num(match.scores?.[0]), num(match.scores?.[1])]
  if (match.bye && (a || b) && !(a && b)) return { winner: a ? 0 : 1, state: 'bye', scores: [null, null] }
  if (!a || !b) return { winner: null, state: 'pending', scores: [null, null] }
  let winner: 0 | 1 | null = match.winner === a.id ? 0 : match.winner === b.id ? 1 : null
  if (winner === null && match.winner == null && scores[0] !== null && scores[1] !== null && scores[0] !== scores[1]) {
    winner = scores[0] > scores[1] ? 0 : 1
  }
  const played = winner !== null || (scores[0] !== null && scores[1] !== null)
  return { winner, state: played ? 'played' : 'unplayed', scores }
}
