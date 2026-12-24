<script setup lang="ts">
import type { BracketId, BracketMatch, BracketProps, BracketRound } from './index'
import { computed, nextTick, ref, useId } from 'vue'
import { useElfLocale } from '../../composables/use-elf-locale'
import { cn } from '../../lib/utils'
import { ScrollArea } from '../scroll-area'
import { bracketMatchVariants, bracketParticipantVariants, resolveMatch } from './index'

const props = withDefaults(defineProps<BracketProps>(), {
  type: 'single',
})
const highlight = defineModel<BracketId | null>('highlight', { default: null })

const { t } = useElfLocale()
const uid = useId()
const root = ref<HTMLElement>()

interface Section {
  heading?: string
  label: string
  rounds: BracketRound[]
  /** Only a single elimination bracket names its last rounds Final, Semi-finals and Quarter-finals. */
  named: boolean
  grand: boolean
}

const label = computed(() => props.label ?? t('bracket'))
const sections = computed<Section[]>(() => {
  const double = props.type === 'double'
  const winners = double ? t('bracketWinners') : undefined
  const out: Section[] = [{ heading: winners, label: winners ?? label.value, rounds: props.rounds, named: !double, grand: false }]
  if (double && props.losers?.length) out.push({ heading: t('bracketLosers'), label: t('bracketLosers'), rounds: props.losers, named: false, grand: false })
  if (double && props.final) out.push({ label: t('bracketGrandFinal'), rounds: [props.final], named: false, grand: true })
  return out
})

function roundTitle(section: Section, round: BracketRound, index: number) {
  if (round.title) return round.title
  if (section.grand) return t('bracketGrandFinal')
  const fromEnd = section.rounds.length - 1 - index
  if (section.named && fromEnd === 0) return t('bracketRoundFinal')
  if (section.named && fromEnd === 1) return t('bracketRoundSemi')
  if (section.named && fromEnd === 2) return t('bracketRoundQuarter')
  return t('bracketRound', { number: index + 1 })
}

const has = (match: BracketMatch, id: BracketId | null) => id !== null && match.participants.some(p => p?.id === id)
const toggle = (id: BracketId) => { highlight.value = highlight.value === id ? null : id }

// One sentence per match: round, number, sides, score and winner, so the result never depends on colour or position.
function matchLabel(title: string, index: number, match: BracketMatch) {
  const r = resolveMatch(match)
  const side = (i: 0 | 1) => match.participants[i]?.name ?? (match.bye ? t('bracketBye') : t('bracketTbd'))
  const parts = [`${title}, ${t('bracketMatch', { number: index + 1 })}`, t('bracketVersus', { a: side(0), b: side(1) })]
  if (r.scores[0] !== null && r.scores[1] !== null) parts.push(t('bracketScore', { a: r.scores[0], b: r.scores[1] }))
  if (r.winner !== null) parts.push(`${t('bracketWinner')}: ${side(r.winner)}`)
  else if (r.state === 'unplayed' || r.state === 'pending') parts.push(t('bracketNotPlayed'))
  return parts.join('. ')
}

// Connectors live in a 100 x 100 box stretched over the round, so match centres are plain percentages: no measuring.
function connectors(round: BracketRound, next: BracketRound | undefined) {
  const n = round.matches.length
  const m = next?.matches.length ?? 0
  if (!next || !n || !m) return []
  const paths = round.matches.map((match, k) => {
    const j = Math.min(m - 1, Math.floor(k * m / n))
    const y1 = (k + 0.5) / n * 100
    const y2 = (j + 0.5) / m * 100
    return { d: `M0 ${y1}H50V${y2}H100`, on: highlight.value !== null && has(match, highlight.value) && has(next.matches[j]!, highlight.value) }
  })
  return paths.sort((a, b) => Number(a.on) - Number(b.on)) // highlighted last, so a shared trunk is not painted over
}

// Roving tabindex over matches, addressed as "section.round.match".
const first = computed(() => {
  for (const [s, section] of sections.value.entries()) {
    const r = section.rounds.findIndex(round => round.matches.length)
    if (r >= 0) return `${s}.${r}.0`
  }
  return ''
})
const active = ref('')
const tabbable = computed(() => {
  const [s, r, m] = active.value.split('.').map(Number)
  return sections.value[s!]?.rounds[r!]?.matches[m!] ? active.value : first.value
})

function target(key: string, [s, r, m]: number[]): string | undefined {
  const sections_ = sections.value
  const here = sections_[s!]!.rounds
  if (key === 'ArrowUp' || key === 'ArrowDown') {
    const d = key === 'ArrowUp' ? -1 : 1
    if (here[r!]!.matches[m! + d]) return `${s}.${r}.${m! + d}`
    const other = sections_[s! + d]?.rounds
    const col = other ? Math.min(r!, other.length - 1) : -1
    const length = other?.[col]?.matches.length
    return length ? `${s! + d}.${col}.${d > 0 ? 0 : length - 1}` : undefined
  }
  const rtl = root.value ? getComputedStyle(root.value).direction === 'rtl' : false
  const d = (key === 'ArrowRight') !== rtl ? 1 : -1
  for (let c = r! + d; here[c]; c += d) {
    const length = here[c]!.matches.length
    if (length) return `${s}.${c}.${Math.min(length - 1, Math.floor(m! * length / here[r!]!.matches.length))}`
  }
}

async function onKeydown(event: KeyboardEvent) {
  if (event.target !== event.currentTarget || !event.key.startsWith('Arrow')) return
  const pos = (event.currentTarget as HTMLElement).dataset.pos!
  event.preventDefault()
  const next = target(event.key, pos.split('.').map(Number))
  if (!next) return
  active.value = next
  await nextTick()
  root.value?.querySelector<HTMLElement>(`[data-pos="${next}"]`)?.focus()
}
</script>

<template>
  <ScrollArea orientation="horizontal" :label="label" :class="cn('w-full', props.class)">
    <div ref="root" data-slot="bracket" :data-type="props.type" class="flex w-max min-w-full flex-col gap-8 p-1">
      <div v-for="(section, s) in sections" :key="s" data-slot="bracket-section" class="flex flex-col gap-3">
        <p v-if="section.heading" :id="`${uid}-${s}`" class="text-sm font-semibold">
          {{ section.heading }}
        </p>
        <ol
          class="flex"
          :aria-labelledby="section.heading ? `${uid}-${s}` : undefined"
          :aria-label="section.heading ? undefined : section.label"
        >
          <li
            v-for="(round, r) in section.rounds"
            :key="r"
            data-slot="bracket-round"
            :class="cn('flex flex-col gap-2', r < section.rounds.length - 1 && 'pe-8')"
          >
            <p :id="`${uid}-${s}-${r}`" class="text-xs font-medium text-muted-foreground">
              {{ roundTitle(section, round, r) }}
            </p>
            <div class="relative flex flex-1 flex-col">
              <ol :aria-labelledby="`${uid}-${s}-${r}`" class="flex flex-1 flex-col">
                <li v-if="!round.matches.length" class="flex flex-1 items-center text-xs text-muted-foreground italic">
                  {{ t('bracketTbd') }}
                </li>
                <li v-for="(match, m) in round.matches" :key="m" class="flex flex-1 items-center py-1.5">
                  <div
                    role="group"
                    data-slot="bracket-match"
                    data-elf-corner="flat"
                    :data-pos="`${s}.${r}.${m}`"
                    :data-state="resolveMatch(match).state"
                    :data-highlighted="has(match, highlight) || undefined"
                    :tabindex="tabbable === `${s}.${r}.${m}` ? 0 : -1"
                    :aria-label="matchLabel(roundTitle(section, round, r), m, match)"
                    :class="bracketMatchVariants({ highlighted: has(match, highlight) })"
                    @keydown="onKeydown"
                    @focusin="active = `${s}.${r}.${m}`"
                  >
                    <slot name="match" :match="match" :resolved="resolveMatch(match)" :highlighted="has(match, highlight)" :toggle="toggle">
                      <template v-for="(p, i) in match.participants" :key="i">
                        <component
                          :is="p ? 'button' : 'div'"
                          :type="p ? 'button' : undefined"
                          :aria-pressed="p ? highlight === p.id : undefined"
                          :tabindex="p && tabbable === `${s}.${r}.${m}` ? 0 : -1"
                          data-slot="bracket-participant"
                          :data-winner="resolveMatch(match).winner === i || undefined"
                          :class="cn(
                            bracketParticipantVariants({
                              state: !p ? 'empty' : resolveMatch(match).winner === i ? 'winner' : resolveMatch(match).winner === null ? 'open' : 'loser',
                              highlighted: !!p && highlight === p.id,
                            }),
                            p && 'cursor-pointer outline-none focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:ring-inset',
                          )"
                          @click="p && toggle(p.id)"
                        >
                          <span v-if="p?.seed !== undefined" class="text-xs text-muted-foreground tabular-nums">{{ p.seed }}</span>
                          <span class="min-w-0 flex-1 wrap-anywhere">{{ p ? p.name : match.bye ? t('bracketBye') : t('bracketTbd') }}</span>
                          <span v-if="resolveMatch(match).winner === i" class="sr-only">{{ t('bracketWinner') }}</span>
                          <span v-if="resolveMatch(match).scores[i] !== null" class="tabular-nums">{{ resolveMatch(match).scores[i] }}</span>
                        </component>
                      </template>
                      <p v-if="resolveMatch(match).state === 'unplayed' || resolveMatch(match).state === 'pending'" class="px-2.5 py-1 text-xs text-muted-foreground">
                        {{ t('bracketNotPlayed') }}
                      </p>
                    </slot>
                  </div>
                </li>
              </ol>
              <svg
                v-if="r < section.rounds.length - 1"
                aria-hidden="true"
                viewBox="0 0 100 100"
                preserveAspectRatio="none"
                class="pointer-events-none absolute start-full top-0 h-full w-8 rtl:-scale-x-100"
              >
                <path
                  v-for="(c, k) in connectors(round, section.rounds[r + 1])"
                  :key="k"
                  data-slot="bracket-connector"
                  :d="c.d"
                  fill="none"
                  vector-effect="non-scaling-stroke"
                  :class="cn('stroke-border motion-safe:transition-colors motion-safe:duration-(--elf-duration-fast) motion-safe:ease-(--elf-ease-out) forced-colors:stroke-[CanvasText]', c.on && 'stroke-primary forced-colors:stroke-[Highlight]')"
                />
              </svg>
            </div>
          </li>
        </ol>
      </div>
    </div>
  </ScrollArea>
</template>
