<script setup lang="ts">
import { ArrowLeft, Code } from '@lucide/vue'

// Full-screen render of one example screen. app.vue drops the site header and footer for /examples/<slug>, so the screen
// owns the whole viewport; a small toolbar at the bottom links back to the gallery, switches the theme and opens the source.
const route = useRoute()
const site = useSite()
const { find } = useTemplates()

const entry = find(String(route.params.slug))
if (!entry) throw createError({ statusCode: 404, statusMessage: 'Unknown example', fatal: true })

const Screen = defineAsyncComponent(entry.load)

useSeoMeta({ title: `${entry.title} example`, description: entry.description })
</script>

<template>
  <div class="relative min-h-dvh bg-background text-foreground">
    <Screen />
    <nav
      aria-label="Example toolbar"
      class="fixed bottom-4 left-1/2 z-50 flex -translate-x-1/2 items-center gap-1 rounded-full border bg-popover/95 p-1 text-popover-foreground shadow-lg backdrop-blur"
    >
      <ElfButton as-child variant="ghost" size="sm" class="rounded-full">
        <NuxtLink to="/examples">
          <ArrowLeft aria-hidden="true" /> <span class="max-sm:sr-only">Examples</span>
        </NuxtLink>
      </ElfButton>
      <ThemeSwitcher />
      <p class="px-2 text-xs whitespace-nowrap text-muted-foreground">
        Sample data
      </p>
      <ElfButton as-child variant="ghost" size="sm" class="rounded-full">
        <a :href="`${site.repo}/tree/main/apps/docs/app/templates/${entry.slug}`" target="_blank" rel="noopener">
          <Code aria-hidden="true" /> <span class="sr-only sm:not-sr-only">Source</span>
        </a>
      </ElfButton>
    </nav>
  </div>
</template>
