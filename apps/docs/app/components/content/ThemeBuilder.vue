<script setup lang="ts">
import type { ElfGeneratedTheme, ElfThemeTokens } from '@xouyi/elfui'
import data from '~/generated/tokens.json'
import { Shuffle } from '@lucide/vue'
import { checkElfTheme, colorToHex, defineElfTheme, elfContrastRatio, elfGoogleFontsUrl, elfThemeDirections, elfThemeToCss, generateElfTheme, randomElfThemeSeed } from '@xouyi/elfui'

type Scheme = 'light' | 'dark'
interface Row { name: string, values: Record<string, { css?: string }> }

const baseThemes = data.themes as string[]
const schemes = data.schemes as Record<string, Scheme>
const rows = data.tokens as Row[]

function shippedTokens(theme: string): Record<string, string> {
  const out: Record<string, string> = {}
  for (const row of rows) {
    const css = row.values[theme]?.css
    if (css) out[row.name] = css
  }
  return out
}

/** The main controls: the tokens that define a theme's look. Everything else is under "All other tokens". */
const mainTokens = [
  ['background', 'Background'], ['foreground', 'Foreground'], ['card', 'Card'], ['primary', 'Primary'],
  ['primary-foreground', 'Primary foreground'], ['secondary', 'Secondary'], ['accent', 'Accent'],
  ['muted-foreground', 'Muted foreground'], ['border', 'Border'], ['input', 'Input border'], ['ring', 'Focus ring'],
  ['destructive', 'Destructive'], ['success', 'Success'], ['warning', 'Warning'], ['info', 'Info'],
] as const
const handled = new Set<string>([...mainTokens.map(([token]) => token), 'radius', 'glass'])

const uid = useId()
const base = ref('nova')
const scheme = ref<Scheme>(schemes.nova ?? 'dark')
const name = ref('my-theme')
const sync = ref(true)
const showFailing = ref(false)
const values = reactive<Record<string, string>>(shippedTokens('nova'))

watch(base, (next) => {
  for (const key of Object.keys(values)) delete values[key]
  Object.assign(values, shippedTokens(next))
  scheme.value = schemes[next] ?? 'dark'
})

// ---- shuffle: a rule-based random theme (generateElfTheme), with locks for the parts to keep
const directionChoice = ref('any')
const schemeChoice = ref<'any' | Scheme>('any')
const seed = ref('')
const keep = reactive({ colours: false, fonts: false, shape: false })
const generated = shallowRef<ElfGeneratedTheme>()
const fontTokens = ['font-sans', 'font-display', 'font-mono']
const shapeTokens = ['radius', 'radius-pill', 'glow', 'glass-blur']

function loadFonts(result: ElfGeneratedTheme) {
  if (!import.meta.client) return
  const href = elfGoogleFontsUrl([result.fonts.display, result.fonts.sans, result.fonts.mono])
  if (document.head.querySelector(`link[href="${CSS.escape(href)}"]`)) return
  const link = document.createElement('link')
  link.rel = 'stylesheet'
  link.href = href
  document.head.append(link)
}

function shuffle(newSeed = true) {
  if (newSeed || !seed.value.trim()) seed.value = randomElfThemeSeed()
  const result = generateElfTheme({
    seed: seed.value,
    direction: directionChoice.value === 'any' ? undefined : directionChoice.value,
    // Kept colours keep their scheme, so the new fonts and shape are chosen for it.
    scheme: keep.colours ? scheme.value : schemeChoice.value === 'any' ? undefined : schemeChoice.value,
  })
  const next = result.theme.tokens as unknown as Record<string, string>
  for (const [token, value] of Object.entries(next)) {
    const isFont = fontTokens.includes(token)
    const isShape = shapeTokens.includes(token)
    if ((isFont && keep.fonts) || (isShape && keep.shape) || (!isFont && !isShape && keep.colours)) continue
    values[token] = value
  }
  if (!keep.colours) scheme.value = result.theme.scheme
  name.value = result.theme.name
  generated.value = result
  if (!keep.fonts) loadFonts(result)
}

const nameValid = computed(() => /^[a-z][a-z0-9-]*$/.test(name.value))
const safeName = computed(() => (nameValid.value ? name.value : 'my-theme'))

// ---- derived tokens: editing a main token can update the tokens that are normally computed from it
function scale(hex: string, factor: number, toward = 0) {
  const n = Number.parseInt(hex.slice(1), 16)
  const channel = (shift: number) => Math.round(Math.min(255, Math.max(0, (((n >> shift) & 255) * (1 - Math.abs(factor))) + toward * Math.abs(factor))))
  return `#${[16, 8, 0].map(s => channel(s).toString(16).padStart(2, '0')).join('')}`
}
function bestForeground(bg: string) {
  const dark = elfContrastRatio('#050505', bg) ?? 0
  const light = elfContrastRatio('#ffffff', bg) ?? 0
  return dark >= light ? '#050505' : '#ffffff'
}
function setToken(token: string, value: string) {
  values[token] = value
  const hex = colorToHex(value)
  if (!sync.value || !hex) return
  if (token === 'foreground') {
    for (const t of ['card-foreground', 'popover-foreground', 'secondary-foreground', 'accent-foreground']) values[t] = value
  }
  else if (token === 'card') {
    values.popover = value
  }
  else if (token === 'primary') {
    values['primary-hover'] = scale(hex, 0.1)
    values['primary-foreground'] = bestForeground(hex)
  }
  else if (['destructive', 'success', 'warning', 'info'].includes(token)) {
    values[`${token}-foreground`] = bestForeground(hex)
    // Text on the page: lighter than the fill on dark themes (destructive only), darker on light themes.
    values[`${token}-text`] = scheme.value === 'light' ? scale(hex, 0.25) : token === 'destructive' ? scale(hex, 0.35, 255) : hex
  }
}
const pickerValue = (token: string) => colorToHex(values[token] ?? '') ?? '#000000'

// ---- radius and glass opacity
const radiusRem = computed(() => {
  const raw = values.radius ?? '0rem'
  const n = Number.parseFloat(raw)
  return Number.isFinite(n) ? (raw.endsWith('px') ? n / 16 : n) : 0
})
const radiusModel = computed({
  get: () => [radiusRem.value],
  set: ([v]) => { values.radius = `${v ?? 0}rem` },
})
const glassModel = computed({
  get: () => [Number.parseFloat(values.glass ?? '70') || 70],
  set: ([v]) => { values.glass = `${v ?? 70}%` },
})

// ---- the generated theme, its CSS and the report
const theme = computed(() => defineElfTheme(
  safeName.value,
  Object.fromEntries(Object.entries(values).filter(([, v]) => v.trim())) as unknown as ElfThemeTokens,
  { scheme: scheme.value },
))
const css = computed(() => elfThemeToCss(theme.value))
const report = computed(() => checkElfTheme(theme.value))
const failing = computed(() => report.value.contrast.filter(row => !row.pass))
const shownRows = computed(() => (showFailing.value ? failing.value : report.value.contrast))
const problems = computed(() => report.value.missing.length + report.value.invalid.length + failing.value.length)
const summary = computed(() => {
  const total = report.value.contrast.length
  if (report.value.ok) return `All ${total} checks pass. The theme meets WCAG 2.2 AA.`
  const parts: string[] = []
  if (failing.value.length) parts.push(`${failing.value.length} of ${total} contrast checks fail`)
  if (report.value.missing.length) parts.push(`${report.value.missing.length} required token${report.value.missing.length === 1 ? ' is' : 's are'} missing`)
  if (report.value.invalid.length) parts.push(`${report.value.invalid.length} value${report.value.invalid.length === 1 ? ' is' : 's are'} not readable`)
  return `${parts.join(', ')}.`
})

// The visible summary updates instantly; the live region waits for the typing to pause so a screen reader is not flooded.
const announcement = ref(summary.value)
let timer: ReturnType<typeof setTimeout> | undefined
watch(summary, (text) => {
  clearTimeout(timer)
  timer = setTimeout(() => { announcement.value = text }, 600)
})
onBeforeUnmount(() => clearTimeout(timer))

// ---- the preview scope: every token as an inline custom property, so nothing leaks in from the site theme
const previewStyle = computed(() => {
  const style: Record<string, string> = { 'color-scheme': scheme.value, '--elf-outline': 'var(--elf-input)', '--elf-field-bg': 'transparent' }
  for (const [token, value] of Object.entries(theme.value.tokens)) {
    if (value) style[`--elf-${token}`] = value
  }
  // The docs site sets its own --font-* at the root; point them back at the theme inside the preview.
  for (const role of ['sans', 'display', 'mono']) {
    if (theme.value.tokens[`font-${role}` as keyof ElfThemeTokens]) style[`--font-${role}`] = `var(--elf-font-${role})`
  }
  return style
})

const otherTokens = computed(() => Object.keys(theme.value.tokens).filter(token => !handled.has(token)))
const statusVariants = ['default', 'success', 'warning', 'info', 'destructive'] as const
const badgeVariants = ['default', 'secondary', 'outline', 'success', 'warning', 'info', 'destructive'] as const
const alertText: Record<string, [string, string]> = {
  default: ['Heads up', 'Registration opens next week.'],
  success: ['Inspection passed', 'You are cleared to queue.'],
  warning: ['Battery is low', 'Swap it before the next match.'],
  info: ['Data syncs at 18:00', 'Offline entries upload automatically.'],
  destructive: ['Could not save', 'Check your connection.'],
}
</script>

<template>
  <div id="theme-builder" class="not-prose my-6 grid gap-6">
    <!-- 0. Shuffle -->
    <section aria-labelledby="tb-shuffle" class="grid gap-4 border bg-card p-4 sm:p-6">
      <div class="grid gap-1">
        <h2 id="tb-shuffle" class="doc-heading text-lg font-semibold">
          Shuffle a starting point
        </h2>
        <p class="text-sm text-muted-foreground">
          Random within rules: a direction picks the font pair, the corners and the colour families, and every result passes the contrast checks. Keep what you like and shuffle the rest.
        </p>
      </div>
      <div class="grid gap-4 sm:grid-cols-3">
        <div class="grid content-start gap-2">
          <ElfLabel :for="`${uid}-direction`">
            Direction
          </ElfLabel>
          <ElfSelect v-model="directionChoice">
            <ElfSelectTrigger :id="`${uid}-direction`">
              <span class="truncate">{{ directionChoice === 'any' ? 'Any' : elfThemeDirections.find(d => d.id === directionChoice)?.label }}</span>
            </ElfSelectTrigger>
            <ElfSelectContent>
              <ElfSelectItem value="any">
                Any
              </ElfSelectItem>
              <ElfSelectItem v-for="d in elfThemeDirections" :key="d.id" :value="d.id">
                {{ d.label }}
              </ElfSelectItem>
            </ElfSelectContent>
          </ElfSelect>
        </div>
        <div class="grid content-start gap-2">
          <ElfLabel :for="`${uid}-scheme-choice`">
            Scheme
          </ElfLabel>
          <ElfSelect v-model="schemeChoice" :disabled="keep.colours">
            <ElfSelectTrigger :id="`${uid}-scheme-choice`">
              <span>{{ schemeChoice === 'any' ? 'Any' : schemeChoice }}</span>
            </ElfSelectTrigger>
            <ElfSelectContent>
              <ElfSelectItem value="any">
                Any
              </ElfSelectItem>
              <ElfSelectItem value="dark">
                dark
              </ElfSelectItem>
              <ElfSelectItem value="light">
                light
              </ElfSelectItem>
            </ElfSelectContent>
          </ElfSelect>
        </div>
        <div class="grid content-start gap-2">
          <ElfLabel :for="`${uid}-seed`">
            Seed
          </ElfLabel>
          <ElfInput :id="`${uid}-seed`" v-model="seed" class="font-mono" placeholder="Random" autocomplete="off" spellcheck="false" @keydown.enter="shuffle(false)" />
        </div>
      </div>
      <fieldset class="flex flex-wrap items-center gap-x-6 gap-y-2">
        <legend class="mb-2 text-sm font-medium">
          Keep
        </legend>
        <div v-for="(label, key) in { colours: 'Colours', fonts: 'Fonts', shape: 'Corners and glow' }" :key="key" class="flex items-center gap-2">
          <ElfCheckbox :id="`${uid}-keep-${key}`" v-model="keep[key]" />
          <ElfLabel :for="`${uid}-keep-${key}`">
            {{ label }}
          </ElfLabel>
        </div>
      </fieldset>
      <div class="flex flex-wrap gap-2">
        <ElfButton @click="shuffle()">
          <Shuffle aria-hidden="true" />
          Shuffle
        </ElfButton>
        <ElfButton variant="outline" :disabled="!seed.trim()" @click="shuffle(false)">
          Use this seed
        </ElfButton>
      </div>
      <ul v-if="generated" class="grid gap-1 border-t pt-3 text-sm text-muted-foreground" aria-label="Why it looks like this">
        <li v-for="note in generated.notes" :key="note">
          {{ note }}
        </li>
      </ul>
      <p class="text-xs text-muted-foreground">
        The preview loads the fonts from Google Fonts. In your app, self-host them (for example with Fontsource).
      </p>
    </section>

    <!-- 1. Start and edit -->
    <section aria-labelledby="tb-edit" class="grid gap-4 border bg-card p-4 sm:p-6">
      <h2 id="tb-edit" class="doc-heading text-lg font-semibold">
        1. Edit the tokens
      </h2>
      <div class="grid gap-4 sm:grid-cols-3">
        <div class="grid content-start gap-2">
          <ElfLabel :for="`${uid}-base`">
            Start from
          </ElfLabel>
          <ElfSelect v-model="base">
            <ElfSelectTrigger :id="`${uid}-base`">
              <span class="truncate">{{ base }}</span>
            </ElfSelectTrigger>
            <ElfSelectContent>
              <ElfSelectItem v-for="t in baseThemes" :key="t" :value="t">
                {{ t }}
              </ElfSelectItem>
            </ElfSelectContent>
          </ElfSelect>
        </div>
        <div class="grid content-start gap-2">
          <ElfLabel :for="`${uid}-name`">
            Theme name
          </ElfLabel>
          <ElfInput :id="`${uid}-name`" v-model="name" :aria-invalid="nameValid ? undefined : true" :aria-describedby="nameValid ? undefined : `${uid}-name-error`" autocomplete="off" spellcheck="false" />
          <p v-if="!nameValid" :id="`${uid}-name-error`" class="text-sm text-destructive-text">
            Use lowercase letters, digits and dashes, starting with a letter. The output uses "my-theme" until then.
          </p>
        </div>
        <div class="grid content-start gap-2">
          <ElfLabel :for="`${uid}-scheme`">
            Colour scheme
          </ElfLabel>
          <ElfSelect v-model="scheme">
            <ElfSelectTrigger :id="`${uid}-scheme`">
              <span>{{ scheme }}</span>
            </ElfSelectTrigger>
            <ElfSelectContent>
              <ElfSelectItem value="dark">
                dark
              </ElfSelectItem>
              <ElfSelectItem value="light">
                light
              </ElfSelectItem>
            </ElfSelectContent>
          </ElfSelect>
        </div>
      </div>

      <div class="flex items-center gap-3">
        <ElfSwitch :id="`${uid}-sync`" v-model="sync" />
        <ElfLabel :for="`${uid}-sync`">
          Update derived tokens (hover, foregrounds, status text) when I change a colour
        </ElfLabel>
      </div>

      <div class="grid gap-x-6 gap-y-3 md:grid-cols-2">
        <div v-for="[token, label] in mainTokens" :key="token" class="grid grid-cols-[minmax(0,1fr)_auto_9rem] items-center gap-2">
          <ElfLabel :for="`${uid}-${token}`">
            {{ label }}
          </ElfLabel>
          <input
            type="color"
            :value="pickerValue(token)"
            :aria-label="`${label} colour picker`"
            class="h-9 w-10 cursor-pointer border border-input bg-transparent p-0.5"
            @input="setToken(token, ($event.target as HTMLInputElement).value)"
          >
          <ElfInput :id="`${uid}-${token}`" :model-value="values[token] ?? ''" class="font-mono text-xs" autocomplete="off" spellcheck="false" @update:model-value="setToken(token, String($event))" />
        </div>
        <div class="grid gap-2">
          <ElfLabel :for="`${uid}-radius`">
            Radius: {{ radiusRem }}rem
          </ElfLabel>
          <ElfSlider :id="`${uid}-radius`" v-model="radiusModel" :min="0" :max="1.5" :step="0.125" aria-label="Radius in rem" />
        </div>
        <div class="grid gap-2">
          <ElfLabel :for="`${uid}-glass`">
            Glass opacity: {{ glassModel[0] }}%
          </ElfLabel>
          <ElfSlider :id="`${uid}-glass`" v-model="glassModel" :min="30" :max="95" :step="1" aria-label="Glass opacity in percent" />
        </div>
      </div>

      <details class="border">
        <summary class="cursor-pointer px-3 py-2 text-sm font-medium">
          All other tokens ({{ otherTokens.length }})
        </summary>
        <div class="grid gap-x-6 gap-y-3 border-t p-3 md:grid-cols-2">
          <div v-for="token in otherTokens" :key="token" class="grid grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)] items-center gap-2">
            <ElfLabel :for="`${uid}-o-${token}`" class="font-mono text-xs">
              --elf-{{ token }}
            </ElfLabel>
            <ElfInput :id="`${uid}-o-${token}`" :model-value="values[token] ?? ''" class="font-mono text-xs" autocomplete="off" spellcheck="false" @update:model-value="setToken(token, String($event))" />
          </div>
        </div>
      </details>
    </section>

    <!-- 2. Preview -->
    <section aria-labelledby="tb-preview" class="grid gap-3">
      <h2 id="tb-preview" class="doc-heading text-lg font-semibold">
        2. Preview
      </h2>
      <div :data-theme="safeName" :style="previewStyle" class="grid gap-6 border bg-background p-4 font-sans text-foreground sm:p-6">
        <div class="grid max-w-prose gap-2">
          <p class="font-display text-3xl leading-tight font-semibold text-balance">
            Qualification day, field 2
          </p>
          <p class="text-sm text-muted-foreground">
            Match 14 starts at 10:40. Bring the spare battery and check the bumpers before queueing. Telemetry: <code class="font-mono text-foreground">vbat=12.6 cycle=18ms</code>
          </p>
        </div>
        <div class="flex flex-wrap items-center gap-2">
          <ElfButton>Primary</ElfButton>
          <ElfButton variant="secondary">
            Secondary
          </ElfButton>
          <ElfButton variant="outline">
            Outline
          </ElfButton>
          <ElfButton variant="destructive">
            Destructive
          </ElfButton>
          <ElfButton variant="link">
            Link
          </ElfButton>
        </div>
        <div class="flex flex-wrap gap-2">
          <ElfBadge v-for="v in badgeVariants" :key="v" :variant="v">
            {{ v }}
          </ElfBadge>
        </div>
        <div class="grid gap-6 lg:grid-cols-2">
          <ElfCard>
            <ElfCardHeader>
              <ElfCardTitle>Robot status</ElfCardTitle>
              <ElfCardDescription>Last match diagnostics.</ElfCardDescription>
            </ElfCardHeader>
            <ElfCardContent class="grid gap-3">
              <div class="grid gap-2">
                <ElfLabel :for="`${uid}-p-email`">
                  Email
                </ElfLabel>
                <ElfInput :id="`${uid}-p-email`" placeholder="you@team.org" />
              </div>
              <ElfTabs default-value="overview">
                <ElfTabsList aria-label="Preview sections">
                  <ElfTabsTrigger value="overview">
                    Overview
                  </ElfTabsTrigger>
                  <ElfTabsTrigger value="members">
                    Members
                  </ElfTabsTrigger>
                </ElfTabsList>
                <ElfTabsContent value="overview" class="text-sm text-muted-foreground">
                  Team overview and recent activity.
                </ElfTabsContent>
                <ElfTabsContent value="members" class="text-sm text-muted-foreground">
                  Member list and roles.
                </ElfTabsContent>
              </ElfTabs>
            </ElfCardContent>
          </ElfCard>
          <div class="grid content-start gap-3">
            <ElfAlert v-for="v in statusVariants" :key="v" :variant="v" role="none">
              <ElfAlertTitle>{{ alertText[v]![0] }}</ElfAlertTitle>
              <ElfAlertDescription>{{ alertText[v]![1] }}</ElfAlertDescription>
            </ElfAlert>
          </div>
        </div>
        <div class="relative isolate overflow-hidden rounded-xl p-6">
          <div aria-hidden="true" class="absolute inset-0 -z-10 bg-linear-to-br from-primary via-accent to-success" />
          <div aria-hidden="true" class="absolute -top-8 -left-8 -z-10 size-40 rounded-full bg-warning opacity-80 blur-2xl" />
          <div aria-hidden="true" class="absolute -right-6 -bottom-10 -z-10 size-44 rounded-full bg-destructive opacity-70 blur-2xl" />
          <ElfCard glass class="w-full max-w-sm">
            <ElfCardHeader>
              <ElfCardTitle>Glass card</ElfCardTitle>
              <ElfCardDescription>Text stays readable over any backdrop.</ElfCardDescription>
            </ElfCardHeader>
            <ElfCardContent>
              <ElfBadge variant="info" glass>
                info
              </ElfBadge>
            </ElfCardContent>
          </ElfCard>
        </div>
      </div>
    </section>

    <!-- 3. Report -->
    <section aria-labelledby="tb-report" class="grid gap-3">
      <h2 id="tb-report" class="doc-heading text-lg font-semibold">
        3. Accessibility report
      </h2>
      <div class="flex flex-wrap items-center gap-3">
        <ElfBadge :variant="report.ok ? 'success' : 'destructive'">
          {{ report.ok ? 'Pass' : `${problems} problem${problems === 1 ? '' : 's'}` }}
        </ElfBadge>
        <p class="text-sm">
          {{ summary }}
        </p>
      </div>
      <p class="sr-only" role="status" aria-live="polite" aria-atomic="true">
        {{ announcement }}
      </p>

      <ElfAlert v-if="report.missing.length" variant="destructive">
        <ElfAlertTitle>Missing required tokens</ElfAlertTitle>
        <ElfAlertDescription>{{ report.missing.map(t => `--elf-${t}`).join(', ') }}</ElfAlertDescription>
      </ElfAlert>
      <ElfAlert v-if="report.invalid.length" variant="destructive">
        <ElfAlertTitle>Unreadable values</ElfAlertTitle>
        <ElfAlertDescription>
          <ul class="list-disc pl-4">
            <li v-for="item in report.invalid" :key="item.token">
              <code>--elf-{{ item.token }}</code>: {{ item.reason }}
            </li>
          </ul>
        </ElfAlertDescription>
      </ElfAlert>

      <div class="flex items-center gap-3">
        <ElfSwitch :id="`${uid}-failing`" v-model="showFailing" />
        <ElfLabel :for="`${uid}-failing`">
          Show failing checks only
        </ElfLabel>
      </div>
      <div class="table-wrap border" tabindex="0">
        <table>
          <caption class="sr-only">
            Contrast checks of the generated theme
          </caption>
          <thead>
            <tr>
              <th scope="col">Foreground</th><th scope="col">Background</th><th scope="col">Required</th><th scope="col">Ratio</th><th scope="col">Result</th>
            </tr>
          </thead>
          <tbody>
            <tr v-if="!shownRows.length">
              <td colspan="5" class="text-sm text-muted-foreground">
                No failing checks.
              </td>
            </tr>
            <tr v-for="row in shownRows" :key="`${row.fg}-${row.bg}`">
              <td class="font-mono text-xs">
                <span class="mr-2 inline-block size-3 border align-middle" :style="{ background: row.fgHex }" aria-hidden="true" />{{ row.fg }}
              </td>
              <td class="font-mono text-xs">
                <span class="mr-2 inline-block size-3 border align-middle" :style="{ background: row.bgHex }" aria-hidden="true" />{{ row.bg }}
              </td>
              <td class="text-xs whitespace-nowrap">
                {{ row.min }}:1 {{ row.kind }}
              </td>
              <td class="font-mono text-xs">
                {{ row.ratio.toFixed(2) }}:1
              </td>
              <td>
                <ElfBadge :variant="row.pass ? 'success' : 'destructive'">
                  {{ row.pass ? 'Pass' : 'Fail' }}
                </ElfBadge>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>

    <!-- 4. CSS -->
    <section aria-labelledby="tb-css" class="grid gap-3">
      <h2 id="tb-css" class="doc-heading text-lg font-semibold">
        4. Copy the CSS
      </h2>
      <ElfCodeBlock :code="css" lang="css" :filename="`${safeName}.css`" header copyable max-height="24rem" />
    </section>
  </div>
</template>
