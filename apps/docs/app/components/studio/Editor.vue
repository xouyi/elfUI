<!--
  Edits the current Studio result in place: colours, fonts and shape, with the contrast check live next to the controls.
  It never navigates away; the parent stores the edited theme as a new history entry.
-->
<script setup lang="ts">
import type { ElfContrastResult, ElfFontChoice, ElfGeneratedTheme } from '@xouyi/elfui'
import { colorToHex, elfThemeFonts } from '@xouyi/elfui'

type Fonts = ElfGeneratedTheme['fonts']

const props = defineProps<{
  tokens: Record<string, string>
  fonts: Fonts
  scheme: 'light' | 'dark'
  failing: ElfContrastResult[]
  checks: number
}>()
const emit = defineEmits<{ change: [tokens: Record<string, string>, fonts: Fonts] }>()

const uid = useId()

const groups: Array<{ title: string, tokens: Array<[string, string]> }> = [
  { title: 'Surfaces', tokens: [['background', 'Background'], ['foreground', 'Text'], ['card', 'Card'], ['muted', 'Muted'], ['muted-foreground', 'Muted text'], ['border', 'Border'], ['input', 'Input border']] },
  { title: 'Brand', tokens: [['primary', 'Primary'], ['primary-foreground', 'Text on primary'], ['secondary', 'Secondary'], ['accent', 'Accent']] },
  { title: 'Status', tokens: [['success', 'Success'], ['warning', 'Warning'], ['destructive', 'Destructive'], ['info', 'Info']] },
  { title: 'Charts', tokens: [['chart-1', 'Chart 1'], ['chart-2', 'Chart 2'], ['chart-3', 'Chart 3'], ['chart-4', 'Chart 4'], ['chart-5', 'Chart 5']] },
]

/** Tokens that normally hold the same value as another one; they follow it while they still match. */
const followers: Record<string, string[]> = {
  'foreground': ['card-foreground', 'popover-foreground', 'secondary-foreground', 'accent-foreground'],
  'card': ['popover'],
  'primary': ['ring'],
  'success': ['success-text'],
  'warning': ['warning-text'],
  'destructive': ['destructive-text'],
  'info': ['info-text'],
}

const triplet = (hex: string) => [1, 3, 5].map(i => Number.parseInt(hex.slice(i, i + 2), 16)).join(' ')

function hexOf(token: string) {
  return colorToHex(props.tokens[token] ?? '') ?? '#000000'
}

function setColor(token: string, raw: string) {
  const value = raw.trim()
  if (!/^#[0-9a-f]{6}$/i.test(value)) return
  const next = { ...props.tokens }
  const old = next[token]
  next[token] = value.toLowerCase()
  for (const f of followers[token] ?? []) {
    if (old && next[f]?.toLowerCase() === old.toLowerCase()) next[f] = next[token]!
  }
  if (token === 'primary' && old) {
    // Hover is a step toward the text colour; the tinted glass carries the primary as an rgb() triplet.
    next['primary-hover'] = `color-mix(in oklab, ${next.primary} 86%, ${props.scheme === 'dark' ? '#ffffff' : '#000000'})`
    const oldHex = colorToHex(old)
    if (oldHex) {
      for (const g of ['glass-border', 'glass-highlight', 'glass-sheen']) {
        if (next[g]) next[g] = next[g]!.replaceAll(`rgb(${triplet(oldHex)} `, `rgb(${triplet(next.primary!)} `)
      }
    }
  }
  emit('change', next, props.fonts)
}

// ---- fonts
const roles = [['display', 'Headings'], ['sans', 'Body'], ['mono', 'Code']] as const
function optionsFor(role: keyof Fonts) {
  return role === 'mono' ? elfThemeFonts.filter(f => f.category === 'mono') : elfThemeFonts
}
function setFont(role: keyof Fonts, family: unknown) {
  const choice = elfThemeFonts.find((f: ElfFontChoice) => f.family === family)
  if (!choice) return
  const fonts = { ...props.fonts, [role]: choice }
  emit('change', { ...props.tokens, [`font-${role}`]: choice.stack }, fonts)
}

// ---- shape
function px(value: string | undefined, fallback: number) {
  if (!value) return fallback
  const n = Number.parseFloat(value)
  if (Number.isNaN(n)) return fallback
  return value.endsWith('rem') ? n * 16 : n
}
const radius = computed(() => [Math.round(px(props.tokens.radius, 0))])
const pill = computed(() => props.tokens['radius-pill'] === '9999px')
const glow = computed(() => [Number.parseFloat(props.tokens.glow ?? '0') || 0])
const blur = computed(() => [px(props.tokens['glass-blur'], 12)])

const edges = [
  { token: 'corner', label: 'Corners', options: ['round', 'cut', 'square'] },
  { token: 'rule', label: 'Rules', options: ['solid', 'dashed', 'dotted'] },
  { token: 'focus-style', label: 'Focus', options: ['ring', 'bar'] },
]
function setEdge(token: string, value: unknown) {
  // Pressing the active item would clear the group; the token keeps its value instead.
  if (typeof value === 'string' && value) setShape({ [token]: value })
}
function setShape(patch: Record<string, string>) {
  emit('change', { ...props.tokens, ...patch }, props.fonts)
}
function setRadius(v: number[] | undefined) {
  const r = `${v?.[0] ?? 0}px`
  setShape(pill.value ? { 'radius': r } : { 'radius': r, 'radius-pill': r })
}
function setPill(on: unknown) {
  setShape({ 'radius-pill': on === true ? '9999px' : props.tokens.radius ?? '0px' })
}
</script>

<template>
  <div class="grid gap-5">
    <div class="grid gap-1.5 border p-3" :class="failing.length ? 'border-l-4 border-l-destructive' : 'border-l-4 border-l-success'" role="status">
      <p class="text-sm font-medium">
        <template v-if="!failing.length">
          All {{ checks }} contrast checks pass.
        </template>
        <template v-else>
          {{ failing.length }} of {{ checks }} contrast checks fail.
        </template>
      </p>
      <ul v-if="failing.length" class="grid gap-0.5 text-xs text-muted-foreground">
        <li v-for="row in failing.slice(0, 6)" :key="`${row.fg}-${row.bg}`" class="flex items-center gap-1.5">
          <span class="inline-flex size-3 shrink-0 border" :style="{ background: row.fgHex }" aria-hidden="true" />
          <span class="inline-flex size-3 shrink-0 border" :style="{ background: row.bgHex }" aria-hidden="true" />
          <span>{{ row.fg }} on {{ row.bg }}: {{ row.ratio.toFixed(2) }}, needs {{ row.min }}</span>
        </li>
        <li v-if="failing.length > 6">
          and {{ failing.length - 6 }} more.
        </li>
      </ul>
      <p v-else class="text-xs text-muted-foreground">
        Changes show in the preview at once. Undo returns to the result before your edits.
      </p>
    </div>

    <section v-for="group in groups" :key="group.title" class="grid gap-2" :aria-labelledby="`${uid}-${group.title}`">
      <h3 :id="`${uid}-${group.title}`" class="text-sm font-medium">
        {{ group.title }}
      </h3>
      <div class="grid gap-1.5">
        <div v-for="[token, label] in group.tokens" :key="token" class="grid grid-cols-[2.25rem_minmax(0,1fr)_6.5rem] items-center gap-2">
          <input
            type="color"
            :value="hexOf(token)"
            :aria-label="`${label} colour picker`"
            class="h-8 w-9 cursor-pointer border border-input bg-transparent p-0.5"
            @input="setColor(token, ($event.target as HTMLInputElement).value)"
          >
          <ElfLabel :for="`${uid}-${token}`" class="truncate text-sm font-normal">
            {{ label }}
          </ElfLabel>
          <ElfInput
            :id="`${uid}-${token}`"
            :model-value="hexOf(token)"
            class="h-8 font-mono text-xs"
            autocomplete="off"
            spellcheck="false"
            maxlength="7"
            @change="setColor(token, ($event.target as HTMLInputElement).value)"
          />
        </div>
      </div>
    </section>

    <section class="grid gap-2" :aria-labelledby="`${uid}-fonts`">
      <h3 :id="`${uid}-fonts`" class="text-sm font-medium">
        Fonts
      </h3>
      <div v-for="[role, label] in roles" :key="role" class="grid grid-cols-[5rem_minmax(0,1fr)] items-center gap-2">
        <ElfLabel :for="`${uid}-font-${role}`" class="text-sm font-normal">
          {{ label }}
        </ElfLabel>
        <ElfSelect :model-value="fonts[role].family" @update:model-value="setFont(role, $event)">
          <ElfSelectTrigger :id="`${uid}-font-${role}`" class="h-8">
            <span class="truncate">{{ fonts[role].family }}</span>
          </ElfSelectTrigger>
          <ElfSelectContent>
            <ElfSelectItem v-for="f in optionsFor(role)" :key="f.family" :value="f.family">
              {{ f.family }}
            </ElfSelectItem>
          </ElfSelectContent>
        </ElfSelect>
      </div>
    </section>

    <section class="grid gap-3" :aria-labelledby="`${uid}-shape`">
      <h3 :id="`${uid}-shape`" class="text-sm font-medium">
        Shape and glow
      </h3>
      <div v-for="edge in edges" :key="edge.token" class="grid grid-cols-[5rem_minmax(0,1fr)] items-center gap-2">
        <span class="text-sm">{{ edge.label }}</span>
        <ElfToggleGroup :model-value="tokens[edge.token]" type="single" variant="outline" size="sm" class="flex flex-wrap justify-start gap-1.5" :aria-label="edge.label" @update:model-value="setEdge(edge.token, $event)">
          <ElfToggleGroupItem v-for="option in edge.options" :key="option" :value="option" class="capitalize data-[state=on]:border-primary">
            {{ option }}
          </ElfToggleGroupItem>
        </ElfToggleGroup>
      </div>
      <div class="grid gap-2">
        <span class="text-sm">Corner radius: {{ radius[0] }}px</span>
        <ElfSlider :model-value="radius" :min="0" :max="24" :step="1" aria-label="Corner radius in pixels" @update:model-value="setRadius" />
      </div>
      <div class="flex items-center gap-2">
        <ElfSwitch :id="`${uid}-pill`" :model-value="pill" @update:model-value="setPill" />
        <ElfLabel :for="`${uid}-pill`" class="font-normal">
          Round pills (badges, chips)
        </ElfLabel>
      </div>
      <div class="grid gap-2">
        <span class="text-sm">Glow: {{ glow[0] }}%</span>
        <ElfSlider :model-value="glow" :min="0" :max="35" :step="1" aria-label="Glow in percent" @update:model-value="(v?: number[]) => setShape({ glow: `${v?.[0] ?? 0}%` })" />
      </div>
      <div class="grid gap-2">
        <span class="text-sm">Glass blur: {{ blur[0] }}px</span>
        <ElfSlider :model-value="blur" :min="0" :max="32" :step="1" aria-label="Glass blur in pixels" @update:model-value="(v?: number[]) => setShape({ 'glass-blur': `${v?.[0] ?? 0}px` })" />
      </div>
    </section>
  </div>
</template>
