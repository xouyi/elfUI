<!--
  Reading this as: a tool for designers and developers, glass identity, ENERGY 1 / RHYTHM 1 / MOTION 1

  - One job: press Shuffle, judge a real-looking interface in a theme that always passes contrast, keep or edit what you like.
  - The preview is the page. The rail is quiet: one primary action, chips and checkboxes that look like what they are.
  - Glass appears only inside the preview (the glass card over a coloured backdrop), where it is the thing being judged.
-->
<script setup lang="ts">
import type { ElfGeneratedTheme, ElfPageMode, ElfPalette, ElfThemeDirection, ElfThemeTokens } from '@xouyi/elfui'
import { Check, Code2, Download, Link2, Palette, PenLine, Redo2, Shuffle, SlidersHorizontal, Undo2 } from '@lucide/vue'
import { checkElfTheme, defineElfTheme, elfClassicPalettes, elfGoogleFontsUrl, elfPageModes, elfThemeDirections, elfThemeToCss, fetchElfPalette, generateElfTheme, randomElfThemeSeed } from '@xouyi/elfui'

type Scheme = 'light' | 'dark'
type Fonts = ElfGeneratedTheme['fonts']

interface Entry {
  id: number
  name: string
  seed: string
  scheme: Scheme
  tokens: Record<string, string>
  fonts: Fonts
  notes: string[]
  direction: ElfThemeDirection
  /** The options that reproduce this result from a link (locks are not part of it). */
  opts: { dir?: string, scheme?: Scheme, palette?: string[], mode?: ElfPageMode }
  paletteLabel?: string
  /** Changed by hand in the editor: the seed no longer reproduces it. */
  edited?: boolean
  headline: string
}

useSeoMeta({
  title: 'Theme Studio',
  description: 'Shuffle a complete ElfUI theme within design rules, or build one around a palette from Coolors, Color Hunt or Lospec. Every result passes WCAG 2.2 AA contrast; copy the CSS or download it.',
})

const route = useRoute()
const router = useRouter()
const { toast } = useToast()
const uid = useId()

const fontTokens = ['font-sans', 'font-display', 'font-mono']
const shapeTokens = ['radius', 'radius-pill', 'corner', 'rule', 'focus-style', 'glow', 'glass-blur']
const defaultSeed = 'studio'

// ---- controls
const directionChoice = ref('any')
const schemeChoice = ref<'any' | Scheme>('any')
/** Empty: no page mode, the direction's own rules. */
const pageMode = ref<ElfPageMode | ''>('')
const keep = reactive({ colours: false, fonts: false, shape: false })
const seedInput = ref(defaultSeed)
const scene = ref('app')
const outputOpen = ref(false)
/** The rail shows the shuffle settings or the editor for the current result. */
const mode = ref<'shuffle' | 'edit'>('shuffle')

const directionSummary = computed(() => elfThemeDirections.find(d => d.id === directionChoice.value)?.summary ?? `Any direction: the seed picks one of the ${elfThemeDirections.length}.`)

const pageModeSummary = computed(() => elfPageModes.find(m => m.id === pageMode.value)?.summary ?? 'None selected: the direction alone decides. Pick one to suit the page; press it again to clear.')
/** Selecting a mode also shows the preview scene for that job. */
const modeScenes: Record<ElfPageMode, string> = { operate: 'app', read: 'article', persuade: 'landing' }
function setPageMode(value: unknown) {
  const next = elfPageModes.find(m => m.id === value)?.id
  pageMode.value = next ?? ''
  scene.value = next ? modeScenes[next] : scene.value
}

// ---- palette
const palette = ref<ElfPalette>()
const pasteText = ref('')
const pasteError = ref('')
const pasteBusy = ref(false)

// ---- history of generated results (the results themselves, so restoring is instant)
const historyLimit = 16
let nextId = 1

function headlineOf(entry: Omit<Entry, 'headline'>) {
  const primary = entry.notes.find(n => n.startsWith('Primary:'))?.match(/^Primary: ([^,;.]+)/)?.[1]
  const fonts = entry.fonts.display.family === entry.fonts.sans.family ? entry.fonts.sans.family : `${entry.fonts.display.family} and ${entry.fonts.sans.family}`
  return `${entry.direction.label}, ${entry.scheme}: ${fonts}${primary ? `, primary ${primary}` : ''}`
}

function build(seed: string, previous?: Entry): Entry {
  const dir = directionChoice.value === 'any' ? undefined : directionChoice.value
  // Kept colours keep their scheme, so the new fonts and shape are chosen for it.
  const forcedScheme = keep.colours && previous ? previous.scheme : schemeChoice.value === 'any' ? undefined : schemeChoice.value
  const colours = palette.value?.colors
  const chosenMode = pageMode.value || undefined
  const result = generateElfTheme({ seed, direction: dir, scheme: forcedScheme, palette: colours, mode: chosenMode })
  const tokens: Record<string, string> = { ...(previous?.tokens ?? {}) }
  for (const [token, value] of Object.entries(result.theme.tokens as unknown as Record<string, string>)) {
    const isFont = fontTokens.includes(token)
    const isShape = shapeTokens.includes(token)
    if (previous && ((isFont && keep.fonts) || (isShape && keep.shape) || (!isFont && !isShape && keep.colours))) continue
    tokens[token] = value
  }
  const kept = [keep.colours && 'colours', keep.fonts && 'fonts', keep.shape && 'shape and glow'].filter(Boolean) as string[]
  const notes = [...result.notes]
  if (previous && kept.length) notes.unshift(`Kept from the previous result: ${kept.join(', ')}.`)
  const base = {
    id: nextId++,
    name: result.theme.name,
    seed: result.seed,
    scheme: previous && keep.colours ? previous.scheme : result.theme.scheme,
    tokens,
    fonts: previous && keep.fonts ? previous.fonts : result.fonts,
    notes,
    direction: result.direction,
    opts: { dir, scheme: forcedScheme, palette: colours, mode: chosenMode },
    paletteLabel: colours ? palette.value?.name : undefined,
  }
  return { ...base, headline: headlineOf(base) }
}

const history = shallowRef<Entry[]>([build(defaultSeed)])
const cursor = ref(0)
const current = computed(() => history.value[cursor.value]!)
const canBack = computed(() => cursor.value > 0)
const canForward = computed(() => cursor.value < history.value.length - 1)
const announcement = ref('')
const ready = ref(false)

function commit(entry: Entry) {
  history.value = [...history.value.slice(0, cursor.value + 1), entry].slice(-historyLimit)
  cursor.value = history.value.length - 1
  settle()
}
function settle() {
  seedInput.value = current.value.seed
  announcement.value = current.value.headline
  loadFonts(current.value.fonts)
}
function shuffle() {
  commit(build(randomElfThemeSeed(), current.value))
}
function applySeed() {
  commit(build(seedInput.value.trim() || randomElfThemeSeed(), current.value))
}
// ---- hand edits: the first edit adds a new history entry, later ones update it, so undo returns to the generated result
function applyEdit(tokens: Record<string, string>, fonts: Fonts) {
  const entry = current.value
  const notes = entry.edited ? entry.notes : ['Edited by hand after generating.', ...entry.notes]
  const base = { ...entry, tokens, fonts, notes, edited: true }
  const next = { ...base, headline: `${headlineOf(base)} (edited)` }
  if (entry.edited) {
    const list = [...history.value]
    list[cursor.value] = next
    history.value = list
    announcement.value = ''
    loadFonts(fonts)
  }
  else {
    commit({ ...next, id: nextId++ })
  }
}
function go(index: number) {
  if (index < 0 || index >= history.value.length) return
  cursor.value = index
  settle()
}

// ---- palette actions
function usePalette(p: ElfPalette) {
  palette.value = p
  keep.colours = false
  shuffle()
}
function clearPalette() {
  palette.value = undefined
  pasteError.value = ''
  shuffle()
}
async function applyPaste() {
  const text = pasteText.value.trim()
  if (!text) {
    pasteError.value = 'Paste a palette link or a list of colours first.'
    return
  }
  pasteBusy.value = true
  pasteError.value = ''
  try {
    usePalette(await fetchElfPalette(text))
  }
  catch (error) {
    const message = error instanceof Error ? error.message : ''
    pasteError.value = !message || message === 'No colours found'
      ? 'No colours found. Paste a Coolors, Color Hunt or Lospec link, or at least two colours such as #264653 #2a9d8f #e9c46a.'
      : message
  }
  finally {
    pasteBusy.value = false
  }
}
function onPaste() {
  // Wait for the pasted text to reach the model, then apply it.
  setTimeout(() => {
    if (pasteText.value.trim()) void applyPaste()
  }, 0)
}
function classicPalette() {
  const list = elfClassicPalettes
  if (!list.length) return
  usePalette(list[Math.floor(Math.random() * list.length)]!)
}

// ---- fonts: injected once per stylesheet. The preview uses Google Fonts; a production app self-hosts them.
function loadFonts(fonts: Fonts) {
  if (!import.meta.client) return
  const href = elfGoogleFontsUrl([fonts.display, fonts.sans, fonts.mono])
  if ([...document.head.querySelectorAll('link[data-studio-fonts]')].some(l => l.getAttribute('href') === href)) return
  const link = document.createElement('link')
  link.rel = 'stylesheet'
  link.href = href
  link.dataset.studioFonts = ''
  document.head.append(link)
}

// ---- the preview scope: every token as an inline custom property, so nothing leaks in from the site theme
const theme = computed(() => defineElfTheme(current.value.name, current.value.tokens as unknown as ElfThemeTokens, { scheme: current.value.scheme }))
const css = computed(() => elfThemeToCss(theme.value))
const report = computed(() => checkElfTheme(theme.value))
const failing = computed(() => report.value.contrast.filter(row => !row.pass))
const previewStyle = computed(() => {
  const style: Record<string, string> = { 'color-scheme': current.value.scheme, '--elf-outline': 'var(--elf-input)', '--elf-field-bg': 'transparent' }
  for (const [token, value] of Object.entries(theme.value.tokens)) {
    if (value) {
      style[`--elf-${token}`] = value
      // Parts that read var(--color-*) (the slider) would otherwise take the value computed at :root, not the preview's.
      style[`--color-${token}`] = `var(--elf-${token})`
    }
  }
  // The docs site sets its own --font-* at the root; point them back at the theme inside the preview.
  for (const role of ['sans', 'display', 'mono']) {
    if (theme.value.tokens[`font-${role}` as keyof ElfThemeTokens]) style[`--font-${role}`] = `var(--elf-font-${role})`
  }
  return style
})

function swatches(entry: Entry) {
  const t = entry.tokens
  return [t.background, t.primary, t['chart-1'] ?? t.accent, t['chart-2'] ?? t.secondary].map(c => c ?? 'transparent')
}

// ---- URL: ?seed=&dir=&scheme=&mode=&palette=
function paletteParam(colors?: string[]) {
  return colors?.map(c => c.replace('#', '').toLowerCase()).join('-')
}
function queryOf(entry: Entry) {
  const query: Record<string, string> = { seed: entry.seed }
  if (entry.opts.dir) query.dir = entry.opts.dir
  if (entry.opts.scheme) query.scheme = entry.opts.scheme
  if (entry.opts.mode) query.mode = entry.opts.mode
  const p = paletteParam(entry.opts.palette)
  if (p) query.palette = p
  return query
}
watch(current, (entry) => {
  if (ready.value) void router.replace({ query: queryOf(entry) })
})
function shareUrl() {
  return new URL(router.resolve({ query: queryOf(current.value) }).href, window.location.origin).href
}
async function copyLink() {
  try {
    await navigator.clipboard.writeText(shareUrl())
    toast.success('Link copied', { description: current.value.edited ? 'The link rebuilds the generated theme without your edits. Use Get the CSS to keep them.' : 'Anyone who opens it gets this theme.' })
  }
  catch {
    toast.error('Could not copy the link', { description: 'Copy the address from the browser bar instead.' })
  }
}

function downloadCss() {
  const url = URL.createObjectURL(new Blob([css.value], { type: 'text/css' }))
  const a = document.createElement('a')
  a.href = url
  a.download = `${current.value.name}.css`
  document.body.append(a)
  a.click()
  a.remove()
  URL.revokeObjectURL(url)
}

// ---- keyboard: S or Space shuffles, arrows or Z / Shift+Z walk the history
function onKey(event: KeyboardEvent) {
  if (event.defaultPrevented || event.ctrlKey || event.metaKey || event.altKey) return
  const target = event.target as HTMLElement | null
  if (target?.closest('input, textarea, select, [contenteditable=""], [contenteditable="true"], [role="dialog"], [role="listbox"], [role="menu"]')) return
  // Widgets own Space and the arrow keys; the letter shortcuts still work next to them.
  const widget = !!target?.closest('button, a[href], summary, [role="tab"], [role="slider"], [role="radio"], [role="switch"], [role="checkbox"], [role="option"], [role="combobox"]')
  const key = event.key
  if (key === 's' || key === 'S' || (key === ' ' && !widget)) {
    event.preventDefault()
    shuffle()
  }
  else if (key === 'z' || key === 'Z') {
    event.preventDefault()
    go(cursor.value + (event.shiftKey ? 1 : -1))
  }
  else if (!widget && key === 'ArrowLeft') {
    event.preventDefault()
    go(cursor.value - 1)
  }
  else if (!widget && key === 'ArrowRight') {
    event.preventDefault()
    go(cursor.value + 1)
  }
}

onMounted(async () => {
  window.addEventListener('keydown', onKey)
  // Server and first client render use the fixed default seed, so hydration matches. The real start happens here.
  const q = route.query
  const one = (v: unknown) => (typeof v === 'string' ? v : undefined)
  const dir = one(q.dir)
  if (dir && elfThemeDirections.some(d => d.id === dir)) directionChoice.value = dir
  const scheme = one(q.scheme)
  if (scheme === 'light' || scheme === 'dark') schemeChoice.value = scheme
  setPageMode(one(q.mode))
  const colours = one(q.palette)?.split('-').filter(h => /^[0-9a-f]{6}$/i.test(h)).map(h => `#${h.toLowerCase()}`)
  if (colours && colours.length >= 2) {
    const classic = elfClassicPalettes.find(p => p.colors.map(c => c.toLowerCase()).join('') === colours.join(''))
    palette.value = classic ?? { name: 'Shared palette', colors: colours, source: 'text' }
  }
  const seed = one(q.seed)?.trim()
  const entry = build(seed || randomElfThemeSeed())
  history.value = [entry]
  cursor.value = 0
  settle()
  await nextTick()
  ready.value = true
  void router.replace({ query: queryOf(entry) })
})
onBeforeUnmount(() => window.removeEventListener('keydown', onKey))

const schemeItems = [['any', 'Any'], ['light', 'Light'], ['dark', 'Dark']] as const
type KeepKey = 'colours' | 'fonts' | 'shape'
function isKept(key: KeepKey) {
  return keep[key]
}
function setKept(key: KeepKey, value: unknown) {
  keep[key] = value === true
}
const keepItems = [{ key: 'colours', label: 'Colours' }, { key: 'fonts', label: 'Fonts' }, { key: 'shape', label: 'Shape & glow' }] as const
const sceneItems = [['app', 'App'], ['article', 'Article'], ['landing', 'Landing'], ['controls', 'Controls']] as const
</script>

<template>
  <!-- Standalone tool: its own slim bar instead of the docs header, sidebar and footer. -->
  <div class="flex min-h-dvh flex-col">
    <header class="flex h-14 shrink-0 items-center gap-3 border-b px-4 sm:px-6">
      <NuxtLink to="/" class="flex items-center gap-2 rounded-md" aria-label="ElfUI home">
        <AppLogo />
      </NuxtLink>
      <span aria-hidden="true" class="text-muted-foreground">/</span>
      <span class="text-sm font-medium">Theme Studio</span>
      <nav aria-label="Studio" class="ml-auto flex items-center gap-4 text-sm">
        <NuxtLink to="/docs/getting-started/introduction" class="underline underline-offset-4">
          Docs
        </NuxtLink>
      </nav>
    </header>
    <main id="main" class="flex-1">
      <div class="mx-auto grid w-full max-w-[100rem] gap-4 p-3 sm:p-4 lg:h-[calc(100dvh-3.5rem)] lg:grid-cols-[22rem_minmax(0,1fr)] lg:grid-rows-[auto_minmax(0,1fr)] lg:[grid-template-areas:'top_preview''controls_preview']">
        <!-- Primary action -->
        <section aria-labelledby="studio-title" class="grid content-start gap-3 lg:[grid-area:top]">
          <div class="grid gap-1">
            <h1 id="studio-title" class="doc-heading text-2xl font-semibold tracking-tight">
              Theme Studio
            </h1>
            <p class="text-sm text-muted-foreground">
              Random within design rules, and every result passes WCAG 2.2 AA contrast.
            </p>
          </div>
          <div class="flex gap-2">
            <ElfButton size="lg" class="flex-1" @click="shuffle">
              <Shuffle aria-hidden="true" />
              Shuffle
            </ElfButton>
            <ElfButton variant="outline" size="icon" class="size-10" aria-label="Previous result" :disabled="!canBack" @click="go(cursor - 1)">
              <Undo2 aria-hidden="true" />
            </ElfButton>
            <ElfButton variant="outline" size="icon" class="size-10" aria-label="Next result" :disabled="!canForward" @click="go(cursor + 1)">
              <Redo2 aria-hidden="true" />
            </ElfButton>
          </div>
          <p class="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted-foreground" aria-label="Keyboard shortcuts">
            <span class="inline-flex items-center gap-1"><ElfKbd>Space</ElfKbd> or <ElfKbd>S</ElfKbd> shuffle</span>
            <span class="inline-flex items-center gap-1"><ElfKbd>←</ElfKbd><ElfKbd>→</ElfKbd> or <ElfKbd>Z</ElfKbd> history</span>
          </p>
        </section>

        <!-- Controls rail -->
        <div class="grid content-start gap-5 border-t pt-4 order-3 lg:order-none lg:[grid-area:controls] lg:overflow-y-auto lg:pr-2">
          <ElfToggleGroup :model-value="mode" type="single" variant="outline" class="grid grid-cols-2 gap-1.5" aria-label="Rail" @update:model-value="(v: unknown) => { if (v === 'shuffle' || v === 'edit') mode = v }">
            <ElfToggleGroupItem value="shuffle" class="data-[state=on]:border-primary">
              <SlidersHorizontal aria-hidden="true" />
              Shuffle settings
            </ElfToggleGroupItem>
            <ElfToggleGroupItem value="edit" class="data-[state=on]:border-primary">
              <PenLine aria-hidden="true" />
              Edit this theme
            </ElfToggleGroupItem>
          </ElfToggleGroup>

          <StudioEditor
            v-if="mode === 'edit'"
            :tokens="current.tokens"
            :fonts="current.fonts"
            :scheme="current.scheme"
            :failing="failing"
            :checks="report.contrast.length"
            @change="applyEdit"
          />
          <template v-else>
            <fieldset class="grid gap-2">
              <legend class="mb-1 text-sm font-medium">
                Direction
              </legend>
              <ElfToggleGroup :model-value="directionChoice" type="single" variant="outline" size="sm" class="flex flex-wrap justify-start gap-1.5" aria-label="Design direction" @update:model-value="(v: unknown) => { if (typeof v === 'string' && v) directionChoice = v }">
                <ElfToggleGroupItem value="any" class="data-[state=on]:border-primary">
                  Any
                </ElfToggleGroupItem>
                <ElfToggleGroupItem v-for="d in elfThemeDirections" :key="d.id" :value="d.id" :title="d.summary" class="data-[state=on]:border-primary">
                  {{ d.label }}
                </ElfToggleGroupItem>
              </ElfToggleGroup>
              <p class="text-xs text-muted-foreground" aria-live="polite">
                {{ directionSummary }}
              </p>
            </fieldset>

            <fieldset class="grid gap-2">
              <legend class="mb-1 text-sm font-medium">
                Page mode
              </legend>
              <ElfToggleGroup :model-value="pageMode" type="single" variant="outline" size="sm" class="flex flex-wrap justify-start gap-1.5" aria-label="Page mode" @update:model-value="setPageMode">
                <ElfToggleGroupItem v-for="m in elfPageModes" :key="m.id" :value="m.id" class="data-[state=on]:border-primary">
                  {{ m.label }}
                </ElfToggleGroupItem>
              </ElfToggleGroup>
              <p class="text-xs text-muted-foreground" aria-live="polite">
                {{ pageModeSummary }}
              </p>
            </fieldset>

            <fieldset class="grid gap-2">
              <legend class="mb-1 text-sm font-medium">
                Scheme
              </legend>
              <ElfToggleGroup :model-value="schemeChoice" type="single" variant="outline" size="sm" class="flex justify-start gap-1.5" aria-label="Colour scheme" :disabled="keep.colours" @update:model-value="(v: unknown) => { if (v === 'any' || v === 'light' || v === 'dark') schemeChoice = v }">
                <ElfToggleGroupItem v-for="[value, label] in schemeItems" :key="value" :value="value" class="data-[state=on]:border-primary">
                  {{ label }}
                </ElfToggleGroupItem>
              </ElfToggleGroup>
            </fieldset>

            <!-- Palette -->
            <section aria-labelledby="studio-palette" class="grid gap-2 border bg-card p-3">
              <h2 id="studio-palette" class="flex items-center gap-2 text-sm font-medium">
                <Palette class="size-4" aria-hidden="true" />
                Colours from a palette
              </h2>
              <div v-if="palette" class="grid gap-2">
                <div class="flex h-8 border" role="img" :aria-label="`${palette.name}: ${palette.colors.join(', ')}`">
                  <span v-for="c in palette.colors" :key="c" class="flex-1" :style="{ background: c }" :title="c" />
                </div>
                <p class="text-xs text-muted-foreground">
                  <span class="font-medium text-foreground">{{ palette.name }}</span>, {{ palette.colors.length }} colours.
                  <template v-if="palette.credit">
                    {{ palette.credit }}.
                  </template>
                  Shuffle keeps this palette and varies direction, fonts and shape.
                </p>
                <ElfButton variant="outline" size="sm" class="justify-self-start" @click="clearPalette">
                  Clear palette
                </ElfButton>
              </div>
              <template v-else>
                <ElfLabel :for="`${uid}-paste`" class="text-xs text-muted-foreground">
                  Paste a Coolors, Color Hunt or Lospec link, or a list of colours.
                </ElfLabel>
              </template>
              <ElfTextarea
                :id="`${uid}-paste`"
                v-model="pasteText"
                :rows="2"
                class="min-h-0 font-mono text-xs"
                placeholder="https://coolors.co/264653-2a9d8f-e9c46a-f4a261-e76f51"
                spellcheck="false"
                autocomplete="off"
                :aria-invalid="pasteError ? true : undefined"
                :aria-describedby="pasteError ? `${uid}-paste-error` : undefined"
                :aria-label="palette ? 'Paste another palette' : undefined"
                @paste="onPaste"
                @input="pasteError = ''"
                @keydown.enter.exact.prevent="applyPaste"
              />
              <p v-if="pasteError" :id="`${uid}-paste-error`" role="alert" class="text-xs text-destructive-text">
                {{ pasteError }}
              </p>
              <div class="flex flex-wrap gap-2">
                <ElfButton size="sm" :disabled="pasteBusy" @click="applyPaste">
                  {{ pasteBusy ? 'Fetching...' : 'Use palette' }}
                </ElfButton>
                <ElfButton variant="outline" size="sm" @click="classicPalette">
                  Classic palette
                </ElfButton>
              </div>
              <p class="text-xs text-muted-foreground">
                Find one on
                <a href="https://coolors.co/palettes/trending" target="_blank" rel="noopener" class="font-medium text-foreground underline underline-offset-4">coolors.co</a>,
                <a href="https://colorhunt.co/" target="_blank" rel="noopener" class="font-medium text-foreground underline underline-offset-4">colorhunt.co</a> or
                <a href="https://lospec.com/palette-list" target="_blank" rel="noopener" class="font-medium text-foreground underline underline-offset-4">lospec.com/palette-list</a>
                and paste it back here.
              </p>
            </section>

            <fieldset class="grid gap-2">
              <legend class="mb-1 text-sm font-medium">
                Keep when shuffling
              </legend>
              <div class="flex flex-wrap gap-x-5 gap-y-2">
                <div v-for="item in keepItems" :key="item.key" class="flex items-center gap-2">
                  <ElfCheckbox :id="`${uid}-keep-${item.key}`" :model-value="isKept(item.key)" @update:model-value="setKept(item.key, $event)" />
                  <ElfLabel :for="`${uid}-keep-${item.key}`">
                    {{ item.label }}
                  </ElfLabel>
                </div>
              </div>
            </fieldset>

            <div class="grid gap-2">
              <ElfLabel :for="`${uid}-seed`" class="text-sm font-medium">
                Seed
              </ElfLabel>
              <div class="flex gap-2">
                <ElfInput :id="`${uid}-seed`" v-model="seedInput" class="font-mono" autocomplete="off" spellcheck="false" aria-describedby="studio-seed-hint" @keydown.enter="applySeed" />
                <ElfButton variant="outline" @click="applySeed">
                  Apply
                </ElfButton>
              </div>
              <p id="studio-seed-hint" class="text-xs text-muted-foreground">
                The same seed and options give the same theme. Press Enter to apply.
              </p>
            </div>
          </template>
        </div>

        <!-- Preview -->
        <section aria-label="Preview" class="grid min-h-0 min-w-0 gap-3 order-2 lg:order-none lg:[grid-area:preview] lg:grid-rows-[auto_minmax(0,1fr)_auto]">
          <div class="flex flex-wrap items-center gap-x-4 gap-y-2">
            <ElfToggleGroup :model-value="scene" type="single" variant="outline" size="sm" aria-label="Preview scene" @update:model-value="(v: unknown) => { if (typeof v === 'string' && v) scene = v }">
              <ElfToggleGroupItem v-for="[value, label] in sceneItems" :key="value" :value="value" class="data-[state=on]:border-primary">
                {{ label }}
              </ElfToggleGroupItem>
            </ElfToggleGroup>
            <p class="min-w-0 flex-1 truncate text-sm text-muted-foreground" :title="current.headline">
              <span class="font-medium text-foreground">{{ current.direction.label }}, {{ current.scheme }}<template v-if="current.edited">, edited</template></span>
              <span class="hidden xl:inline">: {{ current.fonts.display.family }} / {{ current.fonts.sans.family }}</span>
            </p>
            <div class="flex flex-wrap gap-2">
              <ElfButton variant="outline" size="sm" :aria-pressed="mode === 'edit'" @click="mode = mode === 'edit' ? 'shuffle' : 'edit'">
                <PenLine aria-hidden="true" />
                {{ mode === 'edit' ? 'Done editing' : 'Edit' }}
              </ElfButton>
              <ElfButton variant="outline" size="sm" @click="copyLink">
                <Link2 aria-hidden="true" />
                Copy link
              </ElfButton>
              <ElfButton size="sm" variant="secondary" @click="outputOpen = true">
                <Code2 aria-hidden="true" />
                Get the CSS
              </ElfButton>
            </div>
          </div>

          <div
            :data-theme="current.name"
            :style="previewStyle"
            class="min-h-[28rem] min-w-0 overflow-auto border bg-background font-sans text-foreground lg:min-h-0"
            role="region"
            aria-label="Theme preview"
          >
            <StudioSceneApp v-if="scene === 'app'" />
            <StudioSceneArticle v-else-if="scene === 'article'" />
            <StudioSceneLanding v-else-if="scene === 'landing'" />
            <StudioSceneControls v-else />
          </div>

          <div class="grid gap-1.5">
            <div class="flex items-center gap-2">
              <h2 class="text-sm font-medium">
                History
              </h2>
              <p class="text-xs text-muted-foreground">
                Last {{ historyLimit }} results. Click one to restore it.
              </p>
            </div>
            <ul class="flex flex-wrap gap-1.5">
              <li v-for="(entry, i) in history" :key="entry.id">
                <button
                  type="button"
                  class="flex h-9 w-14 overflow-hidden border outline-none focus-visible:ring-3 focus-visible:ring-ring/60"
                  :class="i === cursor ? 'ring-2 ring-primary ring-offset-2 ring-offset-background' : 'opacity-80 hover:opacity-100'"
                  :aria-label="`Result ${i + 1} of ${history.length}: ${entry.headline}`"
                  :aria-current="i === cursor ? 'true' : undefined"
                  :title="entry.headline"
                  @click="go(i)"
                >
                  <span v-for="(c, j) in swatches(entry)" :key="j" class="h-full flex-1" :style="{ background: c }" aria-hidden="true" />
                </button>
              </li>
            </ul>
            <p class="text-xs text-muted-foreground">
              The preview loads fonts from Google Fonts. In production, self-host them (for example with Fontsource).
            </p>
          </div>
        </section>

        <p class="sr-only" role="status" aria-live="polite" aria-atomic="true">
          {{ announcement }}
        </p>

        <!-- Output -->
        <ElfSheet v-model:open="outputOpen">
          <ElfSheetContent side="right" class="w-full gap-0 overflow-y-auto sm:max-w-xl">
            <ElfSheetHeader>
              <ElfSheetTitle>{{ current.name }}</ElfSheetTitle>
              <ElfSheetDescription>{{ current.headline }}. {{ current.opts.mode ? `Page mode: ${current.opts.mode}.` : '' }} {{ current.edited ? `Generated from seed ${current.seed}, then edited.` : `Seed ${current.seed}.` }}</ElfSheetDescription>
            </ElfSheetHeader>
            <div class="grid gap-5 px-4 pb-6">
              <div class="flex flex-wrap gap-2">
                <ElfButton size="sm" @click="downloadCss">
                  <Download aria-hidden="true" />
                  Download .css
                </ElfButton>
                <ElfButton variant="outline" size="sm" @click="copyLink">
                  <Link2 aria-hidden="true" />
                  Copy share link
                </ElfButton>
              </div>

              <div class="flex flex-wrap items-center gap-2">
                <ElfBadge :variant="report.ok ? 'success' : 'destructive'">
                  <Check v-if="report.ok" aria-hidden="true" />
                  {{ report.ok ? 'Pass' : 'Check' }}
                </ElfBadge>
                <p class="text-sm tabular-nums">
                  <template v-if="report.ok">
                    All {{ report.contrast.length }} checks pass.
                  </template>
                  <template v-else>
                    {{ failing.length }} of {{ report.contrast.length }} checks fail. Kept parts can clash with the new ones; shuffle with nothing kept to repair them.
                  </template>
                </p>
              </div>

              <div class="grid gap-2">
                <h3 class="text-sm font-medium">
                  Why it looks like this
                </h3>
                <ul class="grid gap-1 text-sm text-muted-foreground">
                  <li v-for="note in current.notes" :key="note">
                    {{ note }}
                  </li>
                </ul>
              </div>

              <ElfCodeBlock :code="css" lang="css" :filename="`${current.name}.css`" header copyable max-height="24rem" />
              <p class="text-xs text-muted-foreground">
                Save it as <code>assets/css/{{ current.name }}.css</code>, add it to <code>css</code> in <code>nuxt.config.ts</code> and list <code>'{{ current.name }}'</code> in <code>elfui.themes</code>.
              </p>
            </div>
          </ElfSheetContent>
        </ElfSheet>
      </div>
    </main>
  </div>
</template>
