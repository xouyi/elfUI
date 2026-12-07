<script setup lang="ts">
const site = useSite()

// Two groups with the pages people come back to: how to use ElfUI, and where the project lives.
const groups = [
  {
    title: 'Docs',
    links: [
      { label: 'Introduction', to: '/docs/getting-started/introduction' },
      { label: 'Installation', to: '/docs/getting-started/installation-nuxt' },
      { label: 'Theming', to: '/docs/getting-started/theming' },
      { label: 'Accessibility', to: '/docs/resources/accessibility' },
      { label: 'Designing without AI slop', to: '/docs/resources/anti-slop' },
      { label: 'For AI assistants', to: '/docs/resources/for-ai' },
    ],
  },
  {
    title: 'Project',
    links: [
      { label: 'Examples', to: '/examples' },
      { label: 'Roadmap', to: '/docs/resources/roadmap' },
      { label: 'Changelog', to: '/docs/resources/changelog' },
      { label: 'GitHub', href: site.repo },
      { label: 'npm', href: site.npm },
    ],
  },
]
</script>

<template>
  <footer class="mt-8 border-t">
    <div class="mx-auto grid w-full max-w-[90rem] gap-10 px-4 py-10 sm:px-6 md:grid-cols-[minmax(0,1fr)_auto]">
      <div class="grid content-start gap-3">
        <NuxtLink to="/" class="w-fit rounded-md" aria-label="ElfUI home">
          <AppLogo />
        </NuxtLink>
        <p class="max-w-sm text-sm text-muted-foreground">
          ElfUI v{{ site.version }}. MIT licensed. Built on
          <a class="underline underline-offset-4 hover:text-foreground" href="https://reka-ui.com" target="_blank" rel="noopener">Reka UI</a>
          and Tailwind CSS. This site is built with ElfUI.
        </p>
      </div>
      <nav aria-label="Footer" class="grid grid-cols-2 gap-x-12 gap-y-8 text-sm">
        <div v-for="group in groups" :key="group.title">
          <h2 class="mb-3 font-semibold">
            {{ group.title }}
          </h2>
          <ul class="grid gap-2">
            <li v-for="l in group.links" :key="l.label">
              <a v-if="l.href" :href="l.href" target="_blank" rel="noopener" class="text-muted-foreground transition-colors hover:text-foreground">{{ l.label }}</a>
              <NuxtLink v-else :to="l.to" class="text-muted-foreground transition-colors hover:text-foreground">
                {{ l.label }}
              </NuxtLink>
            </li>
          </ul>
        </div>
      </nav>
    </div>
  </footer>
</template>
