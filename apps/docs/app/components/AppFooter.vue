<script setup lang="ts">
const site = useSite()
const { groups } = await useDocsNav()
const componentCount = computed(() => groups.value.find(g => g.path === '/docs/components')?.items.length ?? 0)

const columns = [
  {
    title: 'Docs',
    links: [
      { label: 'Introduction', to: '/docs/getting-started/introduction' },
      { label: 'Theming', to: '/docs/getting-started/theming' },
      { label: 'CLI', to: '/docs/getting-started/cli' },
      { label: 'Registry', to: '/docs/getting-started/registry' },
    ],
  },
  {
    title: 'Components',
    links: [
      { label: 'Button', to: '/docs/components/button' },
      { label: 'Dialog', to: '/docs/components/dialog' },
      { label: 'Data Table', to: '/docs/components/data-table' },
      { label: 'Chart', to: '/docs/components/chart' },
    ],
  },
  {
    title: 'Examples',
    links: [
      { label: 'Gallery', to: '/examples' },
      { label: 'Admin dashboard', to: '/examples/admin-dashboard' },
      { label: 'Sign in', to: '/examples/authentication' },
    ],
  },
  {
    title: 'Resources',
    links: [
      { label: 'For AI (llms.txt)', to: '/docs/resources/for-ai' },
      { label: 'Accessibility', to: '/docs/resources/accessibility' },
      { label: 'Roadmap', to: '/docs/resources/roadmap' },
      { label: 'Changelog', to: '/docs/resources/changelog' },
    ],
  },
]
</script>

<template>
  <footer class="relative mt-8 bg-card/30">
    <div class="hairline absolute inset-x-0 top-0" aria-hidden="true" />
    <div class="mx-auto grid w-full max-w-[90rem] gap-10 px-4 py-12 sm:px-6 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,3fr)]">
      <div class="grid content-start gap-3">
        <NuxtLink to="/" class="w-fit rounded-md" aria-label="ElfUI home">
          <AppLogo />
        </NuxtLink>
        <p class="max-w-xs text-sm text-muted-foreground">
          {{ componentCount }} accessible components for Vue and Nuxt, on Reka UI and Tailwind CSS v4.
        </p>
        <ElfButton as-child variant="outline" size="sm" class="w-fit">
          <a :href="site.repo" target="_blank" rel="noopener"><GithubIcon /> GitHub</a>
        </ElfButton>
      </div>
      <nav aria-label="Footer" class="grid grid-cols-2 gap-8 text-sm sm:grid-cols-4">
        <div v-for="col in columns" :key="col.title">
          <p class="mb-3 font-semibold">
            {{ col.title }}
          </p>
          <ul class="grid gap-2">
            <li v-for="l in col.links" :key="l.to">
              <NuxtLink :to="l.to" class="text-muted-foreground transition-colors hover:text-foreground">
                {{ l.label }}
              </NuxtLink>
            </li>
          </ul>
        </div>
      </nav>
    </div>
    <div class="border-t">
      <p class="mx-auto w-full max-w-[90rem] px-4 py-5 text-xs text-muted-foreground sm:px-6">
        ElfUI v{{ site.version }}. MIT licensed. Built with
        <a class="underline underline-offset-4 hover:text-foreground" href="https://reka-ui.com" target="_blank" rel="noopener">Reka UI</a>
        and Tailwind CSS. This site is built with ElfUI.
      </p>
    </div>
  </footer>
</template>
