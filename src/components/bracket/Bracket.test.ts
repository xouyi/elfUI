import type { BracketRound } from '.'
import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import { defineComponent, h } from 'vue'
import { ConfigProvider } from '../config-provider'
import { Bracket, resolveMatch } from '.'

const p = (id: string, seed?: number) => ({ id, name: id.toUpperCase(), seed })
const cup: BracketRound[] = [
  { matches: [
    { participants: [p('a', 1), p('b', 8)], scores: [3, 1] },
    { participants: [p('c', 4), p('d', 5)], scores: [0, 2] },
    { participants: [p('e', 2), p('f', 7)], scores: [1, 1], winner: 'f' },
    { participants: [p('g', 3), null], bye: true },
  ] },
  { matches: [
    { participants: [p('a', 1), p('d', 5)] },
    { participants: [p('f', 7), p('g', 3)] },
  ] },
  { matches: [{ participants: [null, null] }] },
]

const mountCup = (props: Record<string, unknown> = {}) => mount(Bracket, { props: { rounds: cup, ...props }, attachTo: document.body })
const matches = (w: ReturnType<typeof mountCup>) => w.findAll('[data-slot="bracket-match"]')
const at = (w: ReturnType<typeof mountCup>, pos: string) => w.get(`[data-pos="${pos}"]`)

describe('Bracket', () => {
  it('is nested labelled lists: a list of rounds, each a labelled list of matches', () => {
    const w = mountCup()
    const lists = w.findAll('ol')
    expect(lists[0]!.attributes('aria-label')).toBe('Tournament bracket')
    const rounds = w.findAll('[data-slot="bracket-round"]')
    expect(rounds).toHaveLength(3)
    const inner = rounds[0]!.get('ol')
    expect(w.get(`#${inner.attributes('aria-labelledby')}`).text()).toBe('Quarter-finals')
    expect(inner.findAll('li')).toHaveLength(4)
    expect(w.get('[data-slot="scroll-area-viewport"]').attributes('aria-label')).toBe('Tournament bracket')
  })

  it('names the last rounds of a single bracket from the locale and lets a title win', () => {
    const w = mountCup({ rounds: [cup[0], cup[1], { title: 'Grand decider', matches: cup[2]!.matches }] })
    expect(w.findAll('[data-slot="bracket-round"] > p').map(e => e.text())).toEqual(['Quarter-finals', 'Semi-finals', 'Grand decider'])
    const four = mountCup({ rounds: [cup[0], cup[1], cup[1], cup[2]] })
    expect(four.findAll('[data-slot="bracket-round"] > p').map(e => e.text())).toEqual(['Round 1', 'Quarter-finals', 'Semi-finals', 'Final'])
  })

  it('announces participants, score and winner on each match', () => {
    const w = mountCup()
    expect(at(w, '0.0.0').attributes('aria-label')).toBe('Quarter-finals, Match 1. A versus B. 3 to 1. Winner: A')
    expect(at(w, '0.0.1').attributes('aria-label')).toContain('Winner: D')
    expect(at(w, '0.0.0').get('[data-winner] .sr-only').text()).toBe('Winner')
    expect(at(w, '0.0.0').get('[data-winner]').classes()).toContain('font-semibold')
  })

  it('takes an explicit winner over equal scores, and shows a draw as no winner', () => {
    expect(at(mountCup(), '0.0.2').attributes('aria-label')).toContain('1 to 1. Winner: F')
    expect(resolveMatch({ participants: [p('a'), p('b')], scores: [2, 2] })).toMatchObject({ winner: null, state: 'played' })
  })

  it('handles a bye: the present side advances and the empty side reads Bye', () => {
    const w = mountCup()
    const bye = at(w, '0.0.3')
    expect(bye.attributes('data-state')).toBe('bye')
    expect(bye.attributes('aria-label')).toBe('Quarter-finals, Match 4. G versus Bye. Winner: G')
    expect(bye.text()).toContain('Bye')
    expect(bye.findAll('button')).toHaveLength(1)
    expect(bye.text()).not.toContain('Not played')
  })

  it('shows unplayed and pending matches as not played, never as a score', () => {
    const w = mountCup()
    const unplayed = at(w, '0.1.0')
    expect(unplayed.attributes('data-state')).toBe('unplayed')
    expect(unplayed.text()).toContain('Not played')
    expect(unplayed.text()).not.toMatch(/\b0\b/)
    expect(unplayed.attributes('aria-label')).toContain('Not played')
    const pending = at(w, '0.2.0')
    expect(pending.attributes('data-state')).toBe('pending')
    expect(pending.text()).toContain('To be determined')
    expect(resolveMatch({ participants: [p('a'), p('b')] }).scores).toEqual([null, null])
  })

  it('renders an empty round as a labelled list with a placeholder', () => {
    const w = mountCup({ rounds: [cup[0], { title: 'Final', matches: [] }] })
    const last = w.findAll('[data-slot="bracket-round"]')[1]!
    expect(last.get('ol').attributes('aria-labelledby')).toBeTruthy()
    expect(last.text()).toContain('To be determined')
    expect(last.findAll('[data-slot="bracket-match"]')).toHaveLength(0)
  })

  it('uses a roving tabindex and moves between matches with the arrow keys', async () => {
    const w = mountCup()
    expect(matches(w).filter(m => m.attributes('tabindex') === '0')).toHaveLength(1)
    expect(at(w, '0.0.0').attributes('tabindex')).toBe('0')
    await at(w, '0.0.0').trigger('keydown', { key: 'ArrowDown' })
    expect(document.activeElement).toBe(at(w, '0.0.1').element)
    expect(at(w, '0.0.1').attributes('tabindex')).toBe('0')
    expect(at(w, '0.0.0').attributes('tabindex')).toBe('-1')
    await at(w, '0.0.1').trigger('keydown', { key: 'ArrowRight' })
    expect(document.activeElement).toBe(at(w, '0.1.0').element)
    await at(w, '0.1.0').trigger('keydown', { key: 'ArrowRight' })
    expect(document.activeElement).toBe(at(w, '0.2.0').element)
    await at(w, '0.2.0').trigger('keydown', { key: 'ArrowLeft' })
    expect(document.activeElement).toBe(at(w, '0.1.0').element)
    await at(w, '0.1.0').trigger('keydown', { key: 'ArrowUp' })
    expect(document.activeElement).toBe(at(w, '0.1.0').element)
    w.unmount()
  })

  it('makes only the participants of the active match tabbable', () => {
    const w = mountCup()
    expect(at(w, '0.0.0').findAll('button').map(b => b.attributes('tabindex'))).toEqual(['0', '0'])
    expect(at(w, '0.0.1').findAll('button').map(b => b.attributes('tabindex'))).toEqual(['-1', '-1'])
  })

  it('highlights the path of one participant with v-model:highlight and toggles it by click', async () => {
    const w = mountCup({ highlight: 'a' })
    expect(matches(w).filter(m => m.attributes('data-highlighted')).map(m => m.attributes('data-pos'))).toEqual(['0.0.0', '0.1.0'])
    expect(w.findAll('[data-slot="bracket-participant"][aria-pressed="true"]')).toHaveLength(2)
    const on = w.findAll('svg path').filter(path => path.classes().includes('stroke-primary'))
    expect(on.length).toBeGreaterThan(0)
    await at(w, '0.0.1').findAll('button')[1]!.trigger('click')
    expect(w.emitted('update:highlight')![0]).toEqual(['d'])
    await w.setProps({ highlight: 'd' })
    await at(w, '0.0.1').findAll('button')[1]!.trigger('click')
    expect(w.emitted('update:highlight')![1]).toEqual([null])
  })

  it('hides the connectors from assistive technology', () => {
    const svgs = mountCup().findAll('svg')
    expect(svgs).toHaveLength(2)
    for (const svg of svgs) expect(svg.attributes('aria-hidden')).toBe('true')
  })

  it('renders a single bracket without winners and losers headings', () => {
    const w = mountCup()
    expect(w.findAll('[data-slot="bracket-section"]')).toHaveLength(1)
    expect(w.text()).not.toContain('Winners bracket')
  })

  it('renders winners, losers and the grand final for a double bracket and reaches them by arrow keys', async () => {
    const losers: BracketRound[] = [{ matches: [{ participants: [p('b'), p('c')], scores: [2, 0] }] }]
    const final: BracketRound = { matches: [{ participants: [p('a'), p('b')] }] }
    const w = mountCup({ type: 'double', rounds: cup.slice(0, 2), losers, final })
    expect(w.findAll('[data-slot="bracket-section"]')).toHaveLength(3)
    expect(w.text()).toContain('Winners bracket')
    expect(w.text()).toContain('Losers bracket')
    expect(w.findAll('ol')[0]!.attributes('aria-labelledby')).toBeTruthy()
    expect(w.findAll('[data-slot="bracket-round"] > p').map(e => e.text())).toEqual(['Round 1', 'Round 2', 'Round 1', 'Grand final'])
    await at(w, '0.1.1').trigger('keydown', { key: 'ArrowDown' })
    expect(document.activeElement).toBe(at(w, '1.0.0').element)
    await at(w, '1.0.0').trigger('keydown', { key: 'ArrowDown' })
    expect(document.activeElement).toBe(at(w, '2.0.0').element)
    w.unmount()
  })

  it('lets the match slot render a match', () => {
    const w = mount(Bracket, {
      props: { rounds: cup },
      slots: { match: `<template #match="{ match, resolved }"><span class="custom">{{ match.participants[0]?.name }} {{ resolved.state }}</span></template>` },
    })
    expect(w.findAll('.custom')).toHaveLength(7)
    expect(w.findAll('[data-slot="bracket-participant"]')).toHaveLength(0)
    expect(w.findAll('[data-slot="bracket-match"]')[0]!.attributes('aria-label')).toContain('Winner: A')
  })

  it('follows the locale and merges a custom class last', () => {
    const w = mount(defineComponent({ setup: () => () => h(ConfigProvider, { locale: 'tr' }, () => h(Bracket, { rounds: cup, class: 'max-w-xs' })) }))
    expect(w.find('[data-slot="bracket-round"] > p').text()).toBe('Çeyrek final')
    expect(w.get('[data-slot="scroll-area"]').classes()).toContain('max-w-xs')
  })

  it('renders nothing breakable for no rounds', () => {
    expect(mount(Bracket, { props: { rounds: [] } }).findAll('[data-slot="bracket-match"]')).toHaveLength(0)
  })
})
