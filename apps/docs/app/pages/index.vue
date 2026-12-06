<script setup lang="ts">
import type { DateValue } from '@internationalized/date'
import { ArrowRight, Blocks, ChevronDown, Copy, FileText, Globe, Pencil, Sparkles, Terminal, Trash2, Volume1, Volume2, VolumeX } from '@lucide/vue'
import { siteThemes } from '~/composables/useSiteTheme'

const site = useSite()
useSeoMeta({
  title: 'ElfUI - accessible Vue and Nuxt components on Reka UI and Tailwind v4',
  description: 'Accessible, themeable Vue 3 and Nuxt 4 components on Reka UI and Tailwind CSS v4. Install the package or copy the source, with ten themes, a shadcn-vue registry and llms.txt.',
})
useHead({ titleTemplate: '%s' })

const { groups } = await useDocsNav()
const { templates } = useTemplates()
const componentCount = computed(() => groups.value.find(g => g.path === '/docs/components')?.items.length ?? 0)
const stats = computed(() => [
  { value: componentCount.value, label: 'Components' },
  { value: siteThemes.length, label: 'Themes' },
  { value: templates.length, label: 'Example screens' },
  { value: 0, label: 'axe violations' },
])
const teaser = templates.slice(0, 6)

const install = `bunx ${site.name}@latest init`
const { toast } = useToast()
const { setTheme } = useSiteTheme()
const theme = useDisplayTheme()

const email = ref('')
const subteam = ref('software')
const plan = ref('weekly')
const notifications = ref(true)
const terms = ref(true)
const progress = ref(68)
const volume = ref([60])
const leads = [{ id: 1, name: 'Ayşe Demir' }, { id: 2, name: 'Mehmet Kaya' }, { id: 3, name: 'Zeynep Arslan' }]
const lead = ref<{ id: number, name: string }>()
const matchDate = shallowRef<DateValue>()
const chartData = [
  { team: '10202', auto: 24, teleop: 41 },
  { team: '254', auto: 31, teleop: 55 },
  { team: '1678', auto: 28, teleop: 52 },
]
const chartConfig = { auto: { label: 'Autonomous' }, teleop: { label: 'Teleop' } }
const volumeLabel = computed(() => `${volume.value[0] ?? 0}%`)

const members = ['Ayşe Demir', 'Mehmet Kaya', 'Zeynep Arslan', 'Can Yıldız']
const themeNotes: Record<string, string> = {
  elf: 'Violet on pure black, rounded.',
  nova: 'Gold on obsidian, square corners.',
  woodelf: 'Light: green on white.',
  darkelf: 'Monochrome: white on pure black.',
  seaelf: 'Light: sea blue on white.',
  moonelf: 'Moonlit blue on black.',
  sunelf: 'Light: sun orange and gold on cream.',
  snowelf: 'Light: icy sky blue on snow white.',
  vampirelf: 'Blood red on pitch black.',
  highelf: 'A playful mix: teal, purple, magenta and pink.',
}
</script>

<template>
  <div>
    <section class="relative isolate overflow-hidden">
      <div aria-hidden="true" class="hero-grid absolute inset-0 -z-10" />
      <div aria-hidden="true" class="aurora absolute -top-24 left-[8%] -z-10 size-[28rem] rounded-full" />
      <div aria-hidden="true" class="aurora aurora-alt absolute top-10 -right-24 -z-10 size-[26rem] rounded-full" />
      <div class="mx-auto grid w-full max-w-[90rem] items-center gap-8 px-4 pt-16 pb-14 sm:px-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,32rem)] lg:pt-24 lg:pb-20">
        <div class="grid min-w-0 justify-items-start gap-6">
          <NuxtLink to="/examples" class="pill-border inline-flex max-w-full items-center gap-2 bg-card/70 px-3.5 py-1.5 text-sm backdrop-blur transition-colors hover:bg-accent">
            <Sparkles class="size-4 shrink-0 text-primary" aria-hidden="true" />
            <span class="truncate">New in 1.0 <span aria-hidden="true">·</span> Examples gallery</span>
            <ArrowRight class="size-4 shrink-0" aria-hidden="true" />
          </NuxtLink>
          <h1 class="max-w-4xl text-5xl leading-[1.05] font-bold tracking-tighter text-balance sm:text-6xl lg:text-7xl">
            Accessible components for <ElfGradientText variant="brand">Vue and Nuxt</ElfGradientText>
          </h1>
          <p class="max-w-2xl text-lg text-pretty text-muted-foreground sm:text-xl">
            Built on Reka UI and styled with Tailwind CSS v4. Ten themes, glass, a shadcn-vue registry and llms.txt. Install the package or copy the source.
          </p>
          <div class="flex flex-wrap items-center gap-3">
            <ElfButton as-child size="lg" glow>
              <NuxtLink to="/docs/getting-started/introduction">
                Get started <ArrowRight />
              </NuxtLink>
            </ElfButton>
            <ElfButton as-child size="lg" variant="secondary">
              <NuxtLink to="/examples">
                See examples
              </NuxtLink>
            </ElfButton>
            <ElfButton as-child size="lg" variant="outline">
              <a :href="site.repo" target="_blank" rel="noopener"><GithubIcon /> GitHub</a>
            </ElfButton>
          </div>
          <CodeSnippet :code="install" lang="bash" class="w-full max-w-xl" />
          <dl class="stat-strip mt-2 grid w-full max-w-xl grid-cols-2 gap-y-4 sm:grid-cols-4">
            <div v-for="stat in stats" :key="stat.label" class="px-4 first:pl-0 max-sm:odd:border-l-0 max-sm:odd:pl-0">
              <dd class="text-3xl font-semibold tracking-tight tabular-nums">
                {{ stat.value }}
              </dd>
              <dt class="text-sm text-muted-foreground">
                {{ stat.label }}
              </dt>
            </div>
          </dl>
        </div>
        <div class="relative isolate">
          <div aria-hidden="true" class="eye-glow absolute inset-0 -z-10 hidden lg:block" />
          <HeroEye class="mx-auto hidden max-w-[32rem] lg:block" />
        </div>
      </div>
      <div class="hairline absolute inset-x-0 bottom-0" aria-hidden="true" />
    </section>

    <section class="bg-card/40" aria-labelledby="themes-heading">
      <div class="mx-auto flex w-full max-w-[90rem] flex-col gap-4 px-4 py-8 sm:px-6 md:flex-row md:items-center md:justify-between">
        <div>
          <h2 id="themes-heading" class="text-lg font-semibold">
            Ten themes, one switch
          </h2>
          <p class="text-sm text-muted-foreground">
            Choose a theme and watch every component below change: {{ themeNotes[theme] }}
          </p>
        </div>
        <ThemeToggle :model-value="theme" label="Preview theme" @update:model-value="setTheme" />
      </div>
    </section>

    <section class="mx-auto w-full max-w-[90rem] px-4 py-20 sm:px-6" aria-labelledby="features-heading">
      <p class="text-sm font-medium tracking-widest text-primary uppercase">
        Why ElfUI
      </p>
      <h2 id="features-heading" class="mt-2 max-w-2xl text-3xl font-bold tracking-tight text-balance sm:text-4xl">
        Everything a design system needs, nothing to wire up
      </h2>
      <p class="mt-3 max-w-2xl text-muted-foreground">
        Tokens drive every colour, radius and effect, so a new theme is a single CSS file.
      </p>

      <div class="mt-10 grid gap-4 lg:grid-cols-6">
        <article class="lift-card flex min-w-0 flex-col gap-4 overflow-hidden rounded-lg border bg-card p-6 lg:col-span-4">
          <div>
            <h3 class="font-semibold">
              Glass, built in
            </h3>
            <p class="mt-1 text-sm text-muted-foreground">
              One prop turns cards, buttons, badges, menus and fields into frosted glass that follows the theme.
            </p>
          </div>
          <div class="relative isolate flex flex-1 items-center justify-center overflow-hidden rounded-lg p-6">
            <div aria-hidden="true" class="absolute inset-0 -z-10 bg-linear-to-br from-primary via-accent to-success" />
            <div aria-hidden="true" class="absolute -top-6 -left-6 -z-10 size-28 rounded-full bg-warning opacity-80 blur-2xl" />
            <div aria-hidden="true" class="absolute -right-6 -bottom-8 -z-10 size-32 rounded-full bg-destructive opacity-70 blur-2xl" />
            <ElfCard glass class="w-full max-w-xs gap-3 py-4">
              <ElfCardHeader class="px-4">
                <ElfCardTitle>Deploy ready</ElfCardTitle>
                <ElfCardDescription>Every check passed.</ElfCardDescription>
              </ElfCardHeader>
              <ElfCardFooter class="gap-2 px-4">
                <ElfButton size="sm" glass>
                  Ship it
                </ElfButton>
                <ElfBadge variant="success" glass>
                  Passing
                </ElfBadge>
              </ElfCardFooter>
            </ElfCard>
          </div>
        </article>

        <article class="lift-card flex min-w-0 flex-col gap-4 rounded-lg border bg-card p-6 lg:col-span-2">
          <div>
            <h3 class="font-semibold">
              Ten themes
            </h3>
            <p class="mt-1 text-sm text-muted-foreground">
              Dark and light, rounded and square. Scope any theme to a subtree.
            </p>
          </div>
          <ul class="grid grid-cols-5 gap-2" aria-label="Theme colours">
            <li v-for="t in siteThemes" :key="t.value" class="grid justify-items-center gap-1">
              <span class="size-8 rounded-full border" :style="{ background: t.swatch }" aria-hidden="true" />
              <span class="max-w-full truncate text-[0.625rem] text-muted-foreground">{{ t.label.replace(' elf', '') }}</span>
            </li>
          </ul>
        </article>

        <article class="lift-card flex min-w-0 flex-col gap-4 rounded-lg border bg-card p-6 lg:col-span-2">
          <div>
            <h3 class="font-semibold">
              Accessible by default
            </h3>
            <p class="mt-1 text-sm text-muted-foreground">
              WAI-ARIA patterns on Reka UI, full keyboard support and zero axe violations per example, per theme.
            </p>
          </div>
          <div class="flex flex-col gap-3">
            <div class="flex items-center gap-3">
              <ElfSwitch id="bento-switch" default-value />
              <ElfLabel for="bento-switch">
                Keyboard operable
              </ElfLabel>
            </div>
            <div class="flex flex-wrap gap-2">
              <ElfBadge variant="success">
                AA contrast
              </ElfBadge>
              <ElfBadge variant="outline">
                Focus visible
              </ElfBadge>
            </div>
          </div>
        </article>

        <article class="lift-card flex min-w-0 flex-col gap-4 rounded-lg border bg-card p-6 lg:col-span-2">
          <div>
            <h3 class="flex items-center gap-2 font-semibold">
              <Globe class="size-4 text-primary" aria-hidden="true" /> Localised
            </h3>
            <p class="mt-1 text-sm text-muted-foreground">
              Built-in English and Turkish messages, locale-aware dates and numbers.
            </p>
          </div>
          <ElfDatePicker aria-label="Sample date" class="w-full" />
        </article>

        <article class="lift-card flex min-w-0 flex-col gap-4 rounded-lg border bg-card p-6 lg:col-span-2">
          <div>
            <h3 class="flex items-center gap-2 font-semibold">
              <Blocks class="size-4 text-primary" aria-hidden="true" /> Registry and CLI
            </h3>
            <p class="mt-1 text-sm text-muted-foreground">
              Install the package or copy a component with the shadcn-vue registry.
            </p>
          </div>
          <p class="flex min-w-0 items-center gap-2 border bg-muted px-3 py-2 font-mono text-xs [border-radius:var(--radius-md)]">
            <Terminal class="size-4 shrink-0 text-muted-foreground" aria-hidden="true" />
            <span class="truncate">bunx {{ site.name }} add button</span>
          </p>
        </article>

        <article class="lift-card flex min-w-0 flex-col gap-4 rounded-lg border bg-card p-6 lg:col-span-6 lg:flex-row lg:items-center lg:justify-between">
          <div class="max-w-xl">
            <h3 class="flex items-center gap-2 font-semibold">
              <FileText class="size-4 text-primary" aria-hidden="true" /> Made for AI assistants
            </h3>
            <p class="mt-1 text-sm text-muted-foreground">
              llms.txt and llms-full.txt describe every component, prop and token, so coding assistants write correct ElfUI code.
            </p>
          </div>
          <ElfButton as-child variant="outline">
            <NuxtLink to="/docs/resources/for-ai">
              Read the AI guide <ArrowRight />
            </NuxtLink>
          </ElfButton>
        </article>
      </div>
    </section>

    <div class="hairline" aria-hidden="true" />

    <section class="mx-auto w-full max-w-[90rem] px-4 py-20 sm:px-6" aria-labelledby="examples-heading">
      <div class="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p class="text-sm font-medium tracking-widest text-primary uppercase">
            Examples
          </p>
          <h2 id="examples-heading" class="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
            Real screens, not toy demos
          </h2>
          <p class="mt-3 max-w-2xl text-muted-foreground">
            Dashboards, chat, mail and more, built only with ElfUI and theme tokens. Switch the theme on any of them.
          </p>
        </div>
        <ElfButton as-child variant="outline">
          <NuxtLink to="/examples">
            All {{ templates.length }} examples <ArrowRight />
          </NuxtLink>
        </ElfButton>
      </div>
      <ul class="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3" role="list">
        <li v-for="t in teaser" :key="t.slug">
          <article class="lift-card flex h-full flex-col gap-3 rounded-lg border bg-card p-5">
            <ElfBadge variant="secondary" class="w-fit">
              {{ t.category }}
            </ElfBadge>
            <h3 class="font-semibold">
              <NuxtLink :to="`/examples/${t.slug}`" class="after:absolute after:inset-0 after:content-['']">
                {{ t.title }}
              </NuxtLink>
            </h3>
            <p class="line-clamp-3 text-sm text-muted-foreground">
              {{ t.description }}
            </p>
            <p class="mt-auto flex flex-wrap gap-1.5 pt-1">
              <ElfBadge v-for="c in t.components.slice(0, 4)" :key="c" variant="outline" class="font-normal">
                {{ c }}
              </ElfBadge>
            </p>
          </article>
        </li>
      </ul>
    </section>

    <div class="hairline" aria-hidden="true" />

    <section class="mx-auto w-full max-w-[90rem] px-4 py-20 sm:px-6" aria-labelledby="showcase-heading">
      <p class="text-sm font-medium tracking-widest text-primary uppercase">
        Components
      </p>
      <h2 id="showcase-heading" class="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
        Live components
      </h2>
      <p class="mt-2 max-w-2xl text-muted-foreground">
        Everything here is the real library running in your browser. Click, tab through and type.
      </p>

      <div class="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <ShowcaseCard title="Button" description="Variants, sizes and an optional glow." to="/docs/components/button">
          <ElfButton glow>
            Glow
          </ElfButton>
          <ElfButton variant="secondary">
            Secondary
          </ElfButton>
          <ElfButton variant="outline">
            Outline
          </ElfButton>
          <ElfButton variant="destructive" size="sm">
            Delete
          </ElfButton>
        </ShowcaseCard>

        <ShowcaseCard title="Gradient Text" description="Theme-aware gradients for headlines." to="/docs/components/gradient-text">
          <p class="text-3xl font-semibold tracking-tight">
            Ship <ElfGradientText variant="aurora" animate>faster</ElfGradientText>
          </p>
        </ShowcaseCard>

        <ShowcaseCard title="Glass" description="A frosted-glass option on cards, buttons, overlays, menus and fields." to="/docs/getting-started/theming#glass">
          <div class="relative isolate w-full overflow-hidden rounded-xl p-4">
            <div aria-hidden="true" class="absolute inset-0 -z-10 bg-linear-to-br from-primary via-accent to-success" />
            <div aria-hidden="true" class="absolute -top-6 -left-6 -z-10 size-28 rounded-full bg-warning opacity-80 blur-2xl" />
            <div aria-hidden="true" class="absolute -right-6 -bottom-8 -z-10 size-32 rounded-full bg-destructive opacity-70 blur-2xl" />
            <ElfCard glass class="gap-3 py-4">
              <ElfCardHeader class="px-4">
                <ElfCardTitle>Match ready</ElfCardTitle>
                <ElfCardDescription>All systems calibrated.</ElfCardDescription>
              </ElfCardHeader>
              <ElfCardFooter class="gap-2 px-4">
                <ElfButton size="sm" glass>
                  Start
                </ElfButton>
                <ElfBadge variant="success" glass>
                  Online
                </ElfBadge>
              </ElfCardFooter>
            </ElfCard>
          </div>
        </ShowcaseCard>

        <ShowcaseCard title="Slider" description="Single and range values, sizes and a volume control." to="/docs/components/slider">
          <div class="flex w-full items-center gap-3">
            <ElfButton variant="ghost" size="icon" :aria-label="volume[0] === 0 ? 'Unmute' : 'Mute'" @click="volume = [volume[0] === 0 ? 60 : 0]">
              <VolumeX v-if="volume[0] === 0" />
              <Volume1 v-else-if="(volume[0] ?? 0) < 50" />
              <Volume2 v-else />
            </ElfButton>
            <ElfSlider v-model="volume" :max="100" :step="1" aria-label="Volume" class="flex-1" />
            <span class="w-10 text-right text-sm text-muted-foreground tabular-nums">{{ volumeLabel }}</span>
          </div>
        </ShowcaseCard>

        <ShowcaseCard title="Combobox and Date Picker" description="Searchable selects and locale-aware dates, in English or Turkish." to="/docs/components/combobox">
          <div class="grid w-full gap-3">
            <ElfCombobox v-model="lead" by="id">
              <ElfComboboxAnchor>
                <ElfComboboxInput aria-label="Team lead" placeholder="Pick a team lead" :display-value="(value: { name: string }) => value?.name ?? ''" />
                <ElfComboboxTrigger />
              </ElfComboboxAnchor>
              <ElfComboboxList>
                <ElfComboboxEmpty />
                <ElfComboboxItem v-for="m in leads" :key="m.id" :value="m">
                  {{ m.name }}
                  <ElfComboboxItemIndicator />
                </ElfComboboxItem>
              </ElfComboboxList>
            </ElfCombobox>
            <ElfDatePicker v-model="matchDate" clearable aria-label="Match date" class="w-full" />
          </div>
        </ShowcaseCard>

        <ShowcaseCard title="Chart" description="Themed line, area, bar and donut charts with an accessible data table." to="/docs/components/chart">
          <ElfBarChart
            class="w-full"
            :data="chartData"
            index="team"
            :categories="['auto', 'teleop']"
            :config="chartConfig"
            index-label="Team"
            title="Average points by team"
            :height="180"
          />
        </ShowcaseCard>

        <ShowcaseCard title="Field, Input and Select" description="Labels, hints and form controls wired together." to="/docs/components/field">
          <div class="grid w-full gap-4">
            <ElfField label="Email" description="We never share it.">
              <ElfFieldControl>
                <ElfInput v-model="email" type="email" placeholder="you@example.com" />
              </ElfFieldControl>
            </ElfField>
            <div class="grid gap-2">
              <ElfLabel for="home-subteam">
                Subteam
              </ElfLabel>
              <ElfSelect v-model="subteam">
                <ElfSelectTrigger id="home-subteam" class="w-full">
                  <ElfSelectValue placeholder="Choose a subteam" />
                </ElfSelectTrigger>
                <ElfSelectContent>
                  <ElfSelectItem value="mechanical">
                    Mechanical
                  </ElfSelectItem>
                  <ElfSelectItem value="software">
                    Software
                  </ElfSelectItem>
                  <ElfSelectItem value="outreach">
                    Outreach
                  </ElfSelectItem>
                </ElfSelectContent>
              </ElfSelect>
            </div>
          </div>
        </ShowcaseCard>

        <ShowcaseCard title="Checkbox, Switch and Radio Group" description="Selection controls with real keyboard support." to="/docs/components/checkbox">
          <div class="grid w-full gap-4">
            <div class="flex items-center gap-3">
              <ElfCheckbox id="home-terms" v-model="terms" />
              <ElfLabel for="home-terms">
                Accept the terms
              </ElfLabel>
            </div>
            <div class="flex items-center gap-3">
              <ElfSwitch id="home-notify" v-model="notifications" />
              <ElfLabel for="home-notify">
                Email notifications
              </ElfLabel>
            </div>
            <ElfRadioGroup v-model="plan" aria-label="Digest frequency" class="flex gap-5">
              <div class="flex items-center gap-2">
                <ElfRadioGroupItem id="home-daily" value="daily" />
                <ElfLabel for="home-daily">
                  Daily
                </ElfLabel>
              </div>
              <div class="flex items-center gap-2">
                <ElfRadioGroupItem id="home-weekly" value="weekly" />
                <ElfLabel for="home-weekly">
                  Weekly
                </ElfLabel>
              </div>
            </ElfRadioGroup>
          </div>
        </ShowcaseCard>

        <ShowcaseCard title="Tabs" description="Arrow keys move between panels." to="/docs/components/tabs">
          <ElfTabs default-value="overview" class="w-full">
            <ElfTabsList aria-label="Project sections">
              <ElfTabsTrigger value="overview">
                Overview
              </ElfTabsTrigger>
              <ElfTabsTrigger value="activity">
                Activity
              </ElfTabsTrigger>
            </ElfTabsList>
            <ElfTabsContent value="overview" class="text-sm text-muted-foreground">
              A summary of the project and who works on it.
            </ElfTabsContent>
            <ElfTabsContent value="activity" class="text-sm text-muted-foreground">
              Recent commits, reviews and releases.
            </ElfTabsContent>
          </ElfTabs>
        </ShowcaseCard>

        <ShowcaseCard title="Alert" description="Status messages with a variant for every tone." to="/docs/components/alert">
          <div class="grid w-full gap-3">
            <ElfAlert>
              <ElfAlertTitle>Heads up</ElfAlertTitle>
              <ElfAlertDescription>Your changes are saved automatically.</ElfAlertDescription>
            </ElfAlert>
            <ElfAlert variant="warning">
              <ElfAlertTitle>Battery low</ElfAlertTitle>
              <ElfAlertDescription>Swap it before the next match.</ElfAlertDescription>
            </ElfAlert>
          </div>
        </ShowcaseCard>

        <ShowcaseCard title="Progress" description="A labelled, accessible progress bar." to="/docs/components/progress">
          <div class="grid w-full gap-4">
            <ElfProgress v-model="progress" label="Uploading roster.csv" />
            <div class="flex gap-2">
              <ElfButton size="sm" variant="outline" :disabled="progress <= 0" @click="progress = Math.max(0, progress - 10)">
                -10%
              </ElfButton>
              <ElfButton size="sm" variant="outline" :disabled="progress >= 100" @click="progress = Math.min(100, progress + 10)">
                +10%
              </ElfButton>
            </div>
          </div>
        </ShowcaseCard>

        <ShowcaseCard title="Avatar" description="Image with an initials fallback, and a stacked group." to="/docs/components/avatar">
          <ElfAvatarGroup aria-label="Software subteam, 7 members">
            <ElfAvatar v-for="name in members" :key="name">
              <ElfAvatarFallback :name="name" />
            </ElfAvatar>
            <ElfAvatar>
              <ElfAvatarFallback>+3</ElfAvatarFallback>
            </ElfAvatar>
          </ElfAvatarGroup>
        </ShowcaseCard>

        <ShowcaseCard title="Dropdown Menu" description="Menus with roving focus and type-ahead." to="/docs/components/dropdown-menu">
          <ElfDropdownMenu>
            <ElfDropdownMenuTrigger as-child>
              <ElfButton variant="outline">
                Actions <ChevronDown />
              </ElfButton>
            </ElfDropdownMenuTrigger>
            <ElfDropdownMenuContent align="start">
              <ElfDropdownMenuLabel>Item</ElfDropdownMenuLabel>
              <ElfDropdownMenuItem><Pencil /> Rename</ElfDropdownMenuItem>
              <ElfDropdownMenuItem><Copy /> Duplicate</ElfDropdownMenuItem>
              <ElfDropdownMenuSeparator />
              <ElfDropdownMenuItem variant="destructive">
                <Trash2 /> Delete
              </ElfDropdownMenuItem>
            </ElfDropdownMenuContent>
          </ElfDropdownMenu>
        </ShowcaseCard>

        <ShowcaseCard title="Tooltip" description="Opens on hover and on keyboard focus." to="/docs/components/tooltip">
          <ElfTooltip>
            <ElfTooltipTrigger as-child>
              <ElfButton variant="outline">
                Hover or focus me
              </ElfButton>
            </ElfTooltipTrigger>
            <ElfTooltipContent>Saved to your library</ElfTooltipContent>
          </ElfTooltip>
        </ShowcaseCard>

        <ShowcaseCard title="Dialog and Sheet" description="Modal surfaces that trap and restore focus." to="/docs/components/dialog">
          <ElfDialog>
            <ElfDialogTrigger as-child>
              <ElfButton variant="outline">
                Open dialog
              </ElfButton>
            </ElfDialogTrigger>
            <ElfDialogContent>
              <ElfDialogHeader>
                <ElfDialogTitle>Edit profile</ElfDialogTitle>
                <ElfDialogDescription>Update your display name.</ElfDialogDescription>
              </ElfDialogHeader>
              <ElfInput aria-label="Display name" placeholder="Display name" />
              <ElfDialogFooter>
                <ElfDialogClose as-child>
                  <ElfButton variant="outline">
                    Cancel
                  </ElfButton>
                </ElfDialogClose>
                <ElfButton>Save</ElfButton>
              </ElfDialogFooter>
            </ElfDialogContent>
          </ElfDialog>
          <ElfSheet>
            <ElfSheetTrigger as-child>
              <ElfButton variant="outline">
                Open sheet
              </ElfButton>
            </ElfSheetTrigger>
            <ElfSheetContent side="right">
              <ElfSheetHeader>
                <ElfSheetTitle>Filters</ElfSheetTitle>
                <ElfSheetDescription>Narrow the list down.</ElfSheetDescription>
              </ElfSheetHeader>
              <ElfSheetFooter>
                <ElfSheetClose as-child>
                  <ElfButton>Done</ElfButton>
                </ElfSheetClose>
              </ElfSheetFooter>
            </ElfSheetContent>
          </ElfSheet>
        </ShowcaseCard>

        <ShowcaseCard title="Toast" description="Polite announcements that never steal focus." to="/docs/components/toast">
          <ElfButton variant="outline" @click="toast.success('Roster saved', { description: 'Visible to every member.' })">
            Show toast
          </ElfButton>
        </ShowcaseCard>
      </div>
    </section>

    <section class="border-t bg-card/50" aria-labelledby="cta-heading">
      <div class="mx-auto flex w-full max-w-[90rem] flex-col items-start gap-5 px-4 py-14 sm:px-6">
        <h2 id="cta-heading" class="text-2xl font-semibold tracking-tight sm:text-3xl">
          Build your next interface with ElfUI
        </h2>
        <p class="max-w-2xl text-muted-foreground">
          Every component page has live examples, copyable source, a generated API reference and accessibility notes.
        </p>
        <div class="flex flex-wrap gap-3">
          <ElfButton as-child size="lg">
            <NuxtLink to="/docs/getting-started/introduction">
              Read the docs <ArrowRight />
            </NuxtLink>
          </ElfButton>
          <ElfButton as-child size="lg" variant="outline">
            <NuxtLink to="/docs/components/button">
              Browse components
            </NuxtLink>
          </ElfButton>
        </div>
      </div>
    </section>
  </div>
</template>
