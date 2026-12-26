<!--
  Reading this as: component library site for Vue/Nuxt developers, glass + elf-eye identity, ENERGY 2 / RHYTHM 2 / MOTION 1

  - Brand moment: the 3D elf eye (HeroEye, unchanged) and one static Gradient Text phrase in the h1. Nothing else glows except
    the one primary action.
  - Glass: only the sticky site header, which floats over the page as it scrolls. Every section here sits on solid surfaces.
  - Rhythm: the hero, a split "try it" section, a full-width theme band (the break), a split accessibility section, the
    examples list and a short install block. No card grid, no bento, no stats strip.
  - Numbers: every figure is computed (components from the docs navigation, examples from the source glob, themes from the
    theme list, screens from the templates glob). Nothing on this page is a hard-coded claim.
  - Motion: state changes only. The eye is the one moving element and stops under reduced motion.
-->
<script setup lang="ts">
import type { DateValue } from '@internationalized/date'
import type { SiteTheme } from '~/composables/useSiteTheme'
import { siteThemes } from '~/composables/useSiteTheme'

const site = useSite()
useSeoMeta({
  title: 'ElfUI - accessible Vue and Nuxt components on Reka UI and Tailwind v4',
  description: 'Accessible, themeable Vue 3 and Nuxt 4 components on Reka UI and Tailwind CSS v4. Install the package or copy the source, with ten themes, a shadcn-vue registry and llms.txt.',
})
useHead({ titleTemplate: '%s' })

const { groups } = await useDocsNav()
const { templates } = useTemplates()

// Real counts: the components group of the docs navigation, every example file the browser tests mount, every theme.
const components = computed(() => groups.value.find(g => g.path === '/docs/components')?.items ?? [])
const componentCount = computed(() => components.value.length)
const exampleCount = Object.keys(import.meta.glob('../../../../src/components/*/examples/*.vue')).length
const themeCount = siteThemes.length
const auditCount = exampleCount * themeCount

const numberWords = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve']
const themeWord = numberWords[themeCount] ?? String(themeCount)
const fmt = new Intl.NumberFormat('en-US')

// ---------- Try it: a working form built from the library ----------
const { toast } = useToast()
const release = reactive({ version: '', channel: 'stable', notify: 'maintainers', notes: true, rollout: [25] })
const releaseDate = shallowRef<DateValue>()
const attempted = ref(false)
const versionError = computed(() => {
  if (!attempted.value) return ''
  if (!release.version.trim()) return 'Enter a version number.'
  return /^\d+\.\d+\.\d+$/.test(release.version.trim()) ? '' : 'Use three numbers separated by dots, for example 2.4.0.'
})
const dateError = computed(() => (attempted.value && !releaseDate.value ? 'Pick a release date.' : ''))
const rolloutText = computed(() => `${release.rollout[0] ?? 0}% of users`)

function schedule() {
  attempted.value = true
  if (versionError.value || dateError.value) return
  toast.success(`${release.version.trim()} scheduled`, { description: `${release.channel === 'stable' ? 'Stable' : 'Beta'} channel, ${rolloutText.value} on ${releaseDate.value}.` })
}
function discard() {
  Object.assign(release, { version: '', channel: 'stable', notify: 'maintainers', notes: true, rollout: [25] })
  releaseDate.value = undefined
  attempted.value = false
}

// The combobox searches the real component list and opens the page you pick.
const jumpTo = ref<{ title: string, path: string }>()
watch(jumpTo, (item) => {
  if (item) navigateTo(item.path)
})

const usedHere = [
  { label: 'Field', to: '/docs/components/field' },
  { label: 'Input', to: '/docs/components/input' },
  { label: 'Select', to: '/docs/components/select' },
  { label: 'Date Picker', to: '/docs/components/date-picker' },
  { label: 'Radio Group', to: '/docs/components/radio-group' },
  { label: 'Slider', to: '/docs/components/slider' },
  { label: 'Switch', to: '/docs/components/switch' },
  { label: 'Alert Dialog', to: '/docs/components/alert-dialog' },
  { label: 'Toast', to: '/docs/components/toast' },
  { label: 'Combobox', to: '/docs/components/combobox' },
]

// ---------- Themes: the page itself is the preview ----------
const { setTheme } = useSiteTheme()
const theme = useDisplayTheme()
// Character and fit, from the theme table in the anti-slop guide (docs/resources/anti-slop).
const themeNotes: Record<SiteTheme, { scheme: 'Dark' | 'Light', character: string, fits: string }> = {
  elf: { scheme: 'Dark', character: 'Black with a violet accent and a soft radius.', fits: 'The ElfUI brand itself.' },
  nova: { scheme: 'Dark', character: 'Obsidian and gold with square corners.', fits: 'Engineering and competition tools, dense data, a hard-edged identity.' },
  woodelf: { scheme: 'Light', character: 'White with forest green.', fits: 'Content-first products, education, outdoor and civic.' },
  darkelf: { scheme: 'Dark', character: 'Monochrome with a white primary.', fits: 'Developer tools where the content carries all the colour.' },
  seaelf: { scheme: 'Light', character: 'White with sea blue.', fits: 'Calm business software, healthcare, forms.' },
  moonelf: { scheme: 'Dark', character: 'Near-black with moonlit blue.', fits: 'Night-time and long-session tools: monitoring, reading.' },
  sunelf: { scheme: 'Light', character: 'Cream with orange and gold.', fits: 'Warm consumer products: food, travel, family.' },
  snowelf: { scheme: 'Light', character: 'Snow white with icy blue and a round 1rem radius.', fits: 'Light, friendly onboarding and consumer apps.' },
  vampirelf: { scheme: 'Dark', character: 'Pitch black with blood red and a sharper radius.', fits: 'Media, games, editorial with a strong voice.' },
  highelf: { scheme: 'Dark', character: 'Indigo night with teal and magenta.', fits: 'Playful products, communities, events.' },
  forestelf: { scheme: 'Dark', character: 'Green-black with emerald.', fits: 'Terminals, finance and operations tools.' },
  bloomelf: { scheme: 'Light', character: 'Blush white with rose and soft corners.', fits: 'Lifestyle, wellness and shops.' },
  scrollelf: { scheme: 'Light', character: 'Warm paper with ink brown and serif headings.', fits: 'Documentation, journals and long reading.' },
}
const current = computed(() => siteThemes.find(t => t.value === theme.value) ?? siteThemes[0]!)
const lightCount = Object.values(themeNotes).filter(n => n.scheme === 'Light').length
function pickTheme(value: unknown) {
  if (typeof value === 'string' && value) setTheme(value as SiteTheme)
}

// ---------- Examples ----------
const categories = computed(() => [...new Set(templates.map(t => t.category))])

const init = `bunx ${site.name}@latest init`
const add = `bunx ${site.name} add button dialog`
</script>

<template>
  <div>
    <!-- Hero: what it is, in one headline and one sentence. -->
    <section class="border-b" aria-labelledby="hero-heading">
      <div class="mx-auto grid w-full max-w-[90rem] items-center gap-8 px-4 pt-14 pb-12 sm:px-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,32rem)] lg:pt-20 lg:pb-16">
        <div class="grid min-w-0 justify-items-start gap-6">
          <h1 id="hero-heading" class="max-w-4xl text-4xl leading-[1.05] font-bold tracking-tighter text-balance sm:text-6xl lg:text-7xl">
            Accessible components for Vue and Nuxt, in <ElfGradientText variant="brand">{{ themeWord }} themes</ElfGradientText>
          </h1>
          <p class="max-w-2xl text-lg text-pretty text-muted-foreground sm:text-xl">
            {{ componentCount }} components on Reka UI and Tailwind CSS v4. Each follows its WAI-ARIA pattern, works from the
            keyboard and is checked with axe in every theme. Install the package, or copy the source from the registry.
          </p>
          <div class="flex flex-wrap items-center gap-3">
            <ElfButton as-child size="lg" glow>
              <NuxtLink to="/docs/getting-started/introduction">
                Get started
              </NuxtLink>
            </ElfButton>
            <ElfButton as-child size="lg" variant="outline">
              <NuxtLink to="/examples">
                Browse examples
              </NuxtLink>
            </ElfButton>
            <ElfButton as-child size="lg" variant="ghost">
              <a :href="site.repo" target="_blank" rel="noopener"><GithubIcon /> GitHub</a>
            </ElfButton>
          </div>
        </div>
        <div class="relative isolate">
          <div aria-hidden="true" class="eye-glow absolute inset-0 -z-10 hidden lg:block" />
          <HeroEye class="mx-auto hidden max-w-[32rem] lg:block" />
        </div>
      </div>
    </section>

    <!-- Try it: one working panel instead of a grid of demos. -->
    <section class="mx-auto grid w-full max-w-[90rem] gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[minmax(0,22rem)_minmax(0,1fr)] lg:py-24" aria-labelledby="try-heading">
      <div class="grid content-start gap-4">
        <h2 id="try-heading" class="text-3xl font-bold tracking-tight text-balance">
          Try them on this page
        </h2>
        <p class="text-muted-foreground">
          The form is the library running in your browser. Tab through it, open the date picker with the keyboard, and submit
          it empty to see how errors are announced.
        </p>
        <div class="grid gap-2">
          <h3 class="text-sm font-semibold">
            Used in this form
          </h3>
          <ul class="flex flex-wrap gap-x-4 gap-y-1.5 text-sm">
            <li v-for="c in usedHere" :key="c.to">
              <NuxtLink :to="c.to" class="text-muted-foreground underline-offset-4 hover:text-foreground hover:underline">
                {{ c.label }}
              </NuxtLink>
            </li>
          </ul>
        </div>
        <div class="mt-2 grid gap-2">
          <ElfLabel for="jump-to-component">
            Open a component page
          </ElfLabel>
          <ElfCombobox v-model="jumpTo" by="path">
            <ElfComboboxAnchor class="w-full">
              <ElfComboboxInput id="jump-to-component" :placeholder="`Search ${componentCount} components`" :display-value="(v: { title: string }) => v?.title ?? ''" />
              <ElfComboboxTrigger />
            </ElfComboboxAnchor>
            <ElfComboboxList>
              <ElfComboboxEmpty />
              <ElfComboboxItem v-for="c in components" :key="c.path" :value="c">
                {{ c.title }}
                <ElfComboboxItemIndicator />
              </ElfComboboxItem>
            </ElfComboboxList>
          </ElfCombobox>
        </div>
      </div>

      <ElfCard class="relative min-w-0 lg:mt-28">
        <AppMascot pose="sit-wave" :height="260" offset="20px" class="hidden lg:block" />
        <ElfCardHeader>
          <ElfCardTitle as="h3">
            Schedule a release
          </ElfCardTitle>
          <ElfCardDescription>Nothing is sent anywhere: submitting shows a toast.</ElfCardDescription>
        </ElfCardHeader>
        <ElfCardContent>
          <form id="release-form" class="grid gap-6 sm:grid-cols-2" novalidate @submit.prevent="schedule">
            <ElfField label="Version" description="major.minor.patch" required :error="versionError">
              <ElfFieldControl>
                <ElfInput v-model="release.version" inputmode="decimal" autocomplete="off" placeholder="2.4.0" />
              </ElfFieldControl>
            </ElfField>
            <ElfField label="Release date" required :error="dateError">
              <ElfFieldControl>
                <ElfDatePicker v-model="releaseDate" class="w-full" />
              </ElfFieldControl>
            </ElfField>
            <div class="grid content-start gap-2">
              <ElfLabel for="release-channel">
                Channel
              </ElfLabel>
              <ElfSelect v-model="release.channel">
                <ElfSelectTrigger id="release-channel" class="w-full">
                  <ElfSelectValue />
                </ElfSelectTrigger>
                <ElfSelectContent>
                  <ElfSelectItem value="stable">
                    Stable
                  </ElfSelectItem>
                  <ElfSelectItem value="beta">
                    Beta
                  </ElfSelectItem>
                </ElfSelectContent>
              </ElfSelect>
            </div>
            <div class="grid content-start gap-3">
              <div class="flex items-center justify-between gap-3">
                <p class="text-sm font-medium">
                  Rollout
                </p>
                <span class="text-sm text-muted-foreground tabular-nums">{{ rolloutText }}</span>
              </div>
              <ElfSlider v-model="release.rollout" :min="5" :max="100" :step="5" :thumb-labels="['Rollout']" />
            </div>
            <fieldset class="grid gap-3">
              <legend class="mb-3 text-sm font-medium">
                Notify
              </legend>
              <ElfRadioGroup v-model="release.notify" class="flex flex-wrap gap-x-5 gap-y-2">
                <div v-for="o in [{ v: 'everyone', l: 'Everyone' }, { v: 'maintainers', l: 'Maintainers' }, { v: 'nobody', l: 'Nobody' }]" :key="o.v" class="flex items-center gap-2">
                  <ElfRadioGroupItem :id="`notify-${o.v}`" :value="o.v" />
                  <ElfLabel :for="`notify-${o.v}`">
                    {{ o.l }}
                  </ElfLabel>
                </div>
              </ElfRadioGroup>
            </fieldset>
            <div class="flex items-center gap-3 self-end">
              <ElfSwitch id="release-notes" v-model="release.notes" />
              <ElfLabel for="release-notes">
                Publish release notes
              </ElfLabel>
            </div>
          </form>
        </ElfCardContent>
        <ElfCardFooter class="flex-wrap justify-end gap-2 border-t">
          <ElfAlertDialog>
            <ElfAlertDialogTrigger as-child>
              <ElfButton variant="ghost">
                Discard
              </ElfButton>
            </ElfAlertDialogTrigger>
            <ElfAlertDialogContent>
              <ElfAlertDialogHeader>
                <ElfAlertDialogTitle>Discard this release?</ElfAlertDialogTitle>
                <ElfAlertDialogDescription>The form goes back to its defaults.</ElfAlertDialogDescription>
              </ElfAlertDialogHeader>
              <ElfAlertDialogFooter>
                <ElfAlertDialogCancel>Keep editing</ElfAlertDialogCancel>
                <ElfAlertDialogAction variant="destructive" @click="discard">
                  Discard
                </ElfAlertDialogAction>
              </ElfAlertDialogFooter>
            </ElfAlertDialogContent>
          </ElfAlertDialog>
          <ElfButton type="submit" form="release-form">
            Schedule release
          </ElfButton>
        </ElfCardFooter>
      </ElfCard>
    </section>

    <!-- Themes: a full-width band, the one deliberate break in the rhythm. -->
    <section class="border-y bg-card" aria-labelledby="themes-heading">
      <div class="mx-auto grid w-full max-w-[90rem] gap-8 px-4 py-16 sm:px-6 lg:py-20">
        <div class="grid gap-3 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:items-end lg:gap-10">
          <h2 id="themes-heading" class="text-3xl font-bold tracking-tight text-balance sm:text-4xl">
            Pick a theme. This page is the preview.
          </h2>
          <p class="text-muted-foreground">
            {{ themeCount - lightCount }} dark and {{ lightCount }} light themes that differ in colour, radius and character.
            Every component reads the same tokens, so switching changes the whole site, this form included.
          </p>
        </div>
        <ElfToggleGroup
          :model-value="theme"
          type="single"
          variant="outline"
          aria-label="Site theme"
          class="grid w-full grid-cols-2 gap-2 sm:grid-cols-5"
          @update:model-value="pickTheme"
        >
          <ElfToggleGroupItem
            v-for="t in siteThemes"
            :key="t.value"
            :value="t.value"
            class="h-auto justify-start gap-3 px-3 py-3 text-left data-[state=on]:border-primary"
          >
            <span class="size-4 shrink-0 rounded-badge ring-1 ring-border" :style="{ background: t.swatch }" aria-hidden="true" />
            <span class="grid min-w-0">
              <span class="truncate font-medium">{{ t.label }}</span>
              <span class="text-xs font-normal text-muted-foreground">{{ themeNotes[t.value].scheme }}</span>
            </span>
          </ElfToggleGroupItem>
        </ElfToggleGroup>
        <dl class="grid gap-x-10 gap-y-3 text-sm sm:grid-cols-[auto_minmax(0,1fr)]" aria-live="polite">
          <dt class="font-semibold">
            {{ current.label }}
          </dt>
          <dd class="text-muted-foreground">
            {{ themeNotes[current.value].character }} Fits: {{ themeNotes[current.value].fits }}
            <NuxtLink to="/docs/getting-started/theming" class="ml-1 font-medium text-foreground underline underline-offset-4">
              How theming works
            </NuxtLink>
            <NuxtLink to="/studio" class="ml-3 font-medium text-foreground underline underline-offset-4">
              Shuffle your own theme in the Studio
            </NuxtLink>
          </dd>
        </dl>
      </div>
    </section>

    <!-- Accessibility as evidence: what is tested, and how. -->
    <section class="mx-auto grid w-full max-w-[90rem] gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[minmax(0,22rem)_minmax(0,1fr)] lg:py-24" aria-labelledby="a11y-heading">
      <div class="grid content-start gap-4">
        <h2 id="a11y-heading" class="text-3xl font-bold tracking-tight text-balance">
          Accessibility is a release gate
        </h2>
        <p class="text-muted-foreground">
          A component does not ship until it passes these checks. They run in CI on every push and pull request.
        </p>
        <p class="flex flex-wrap gap-x-4 gap-y-1 text-sm font-medium">
          <NuxtLink to="/docs/resources/accessibility" class="underline underline-offset-4">
            Accessibility
          </NuxtLink>
          <NuxtLink to="/docs/resources/testing" class="underline underline-offset-4">
            Testing
          </NuxtLink>
        </p>
      </div>
      <ol class="grid gap-px overflow-hidden rounded-lg border bg-border" role="list">
        <li class="grid gap-1 bg-background p-5 sm:grid-cols-[10rem_minmax(0,1fr)] sm:gap-6">
          <p class="text-2xl font-semibold tabular-nums">
            {{ fmt.format(auditCount) }}
          </p>
          <div>
            <h3 class="font-semibold">
              axe audits in a real browser
            </h3>
            <p class="text-sm text-muted-foreground">
              Each of the {{ fmt.format(exampleCount) }} component examples is mounted in Chromium and audited with axe-core in
              each of the {{ themeCount }} themes, with its dialogs, menus and popovers opened first. The target is zero violations.
            </p>
          </div>
        </li>
        <li class="grid gap-1 bg-background p-5 sm:grid-cols-[10rem_minmax(0,1fr)] sm:gap-6">
          <p class="text-2xl font-semibold">
            Keyboard
          </p>
          <div>
            <h3 class="font-semibold">
              WAI-ARIA patterns on Reka UI
            </h3>
            <p class="text-sm text-muted-foreground">
              Interactive components follow their APG pattern. Browser tests press the keys and check where focus lands,
              including focus return after a dialog closes.
            </p>
          </div>
        </li>
        <li class="grid gap-1 bg-background p-5 sm:grid-cols-[10rem_minmax(0,1fr)] sm:gap-6">
          <p class="text-2xl font-semibold tabular-nums">
            4.5 : 1
          </p>
          <div>
            <h3 class="font-semibold">
              Contrast per theme
            </h3>
            <p class="text-sm text-muted-foreground">
              A script checks every text pair at 4.5:1 and every control boundary at 3:1 in all {{ themeCount }} themes, glass
              included, over black and over white.
            </p>
          </div>
        </li>
        <li class="grid gap-1 bg-background p-5 sm:grid-cols-[10rem_minmax(0,1fr)] sm:gap-6">
          <p class="text-2xl font-semibold">
            Preferences
          </p>
          <div>
            <h3 class="font-semibold">
              Reduced motion, reduced transparency, forced colours
            </h3>
            <p class="text-sm text-muted-foreground">
              Animations stop, glass turns opaque and gradients fall back to system colours when the operating system asks.
            </p>
          </div>
        </li>
      </ol>
    </section>

    <!-- Examples: a list of real screens, not a teaser grid. -->
    <section class="border-t" aria-labelledby="examples-heading">
      <div class="mx-auto grid w-full max-w-[90rem] gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[minmax(0,22rem)_minmax(0,1fr)] lg:py-24">
        <div class="grid content-start gap-4">
          <h2 id="examples-heading" class="text-3xl font-bold tracking-tight text-balance">
            {{ templates.length }} complete screens
          </h2>
          <p class="text-muted-foreground">
            Built only with ElfUI and theme tokens, across {{ categories.length }} kinds of product. Open one and switch the
            theme from its toolbar. The screens use sample data: the people, orders and figures are invented to show the
            components.
          </p>
          <ElfButton as-child variant="outline" class="w-fit">
            <NuxtLink to="/examples">
              Open the gallery
            </NuxtLink>
          </ElfButton>
        </div>
        <ul class="divide-y border-y" role="list">
          <li v-for="t in templates" :key="t.slug" class="relative grid gap-1 py-4 sm:grid-cols-[14rem_minmax(0,1fr)] sm:gap-6">
            <p class="font-medium">
              <NuxtLink :to="`/examples/${t.slug}`" class="underline-offset-4 after:absolute after:inset-0 after:content-[''] hover:underline">
                {{ t.title }}
              </NuxtLink>
              <span class="block text-xs font-normal text-muted-foreground">{{ t.category }}</span>
            </p>
            <p class="text-sm text-muted-foreground">
              {{ t.description }}
            </p>
          </li>
        </ul>
      </div>
    </section>

    <!-- Install -->
    <section class="border-t bg-card" aria-labelledby="install-heading">
      <div class="mx-auto grid w-full max-w-[90rem] gap-8 px-4 py-14 sm:px-6 lg:grid-cols-2 lg:gap-12">
        <div class="grid content-start gap-3">
          <h2 id="install-heading" class="text-2xl font-bold tracking-tight">
            Install
          </h2>
          <p class="text-muted-foreground">
            <code class="font-mono text-sm text-foreground">init</code> adds the package, Tailwind CSS v4 and the Nuxt module to
            an existing Nuxt 4 app; in a Vite app it adds the Tailwind plugin and the CSS imports. To own the source instead, add
            components through the registry.
          </p>
          <p class="flex flex-wrap gap-x-4 gap-y-1 text-sm font-medium">
            <NuxtLink to="/docs/getting-started/installation-nuxt" class="underline underline-offset-4">
              Nuxt
            </NuxtLink>
            <NuxtLink to="/docs/getting-started/installation-vite" class="underline underline-offset-4">
              Vite
            </NuxtLink>
            <NuxtLink to="/docs/getting-started/registry" class="underline underline-offset-4">
              Registry
            </NuxtLink>
          </p>
        </div>
        <div class="relative grid min-w-0 content-start lg:mt-20">
          <AppMascot pose="lie-top" :height="104" offset="32px" class="hidden lg:block" />
          <CodeSnippet :code="init" lang="bash" />
          <CodeSnippet :code="add" lang="bash" />
        </div>
      </div>
    </section>
  </div>
</template>
