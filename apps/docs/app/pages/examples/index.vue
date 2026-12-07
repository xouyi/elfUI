<script setup lang="ts">
import { ArrowRight, Code } from '@lucide/vue'

const site = useSite()
const { templates } = useTemplates()

useSeoMeta({
  title: 'Examples',
  description: 'Complete example screens built only with ElfUI: admin dashboard, sign in, video streaming, music, shop, chat, mail, project board and more. Every screen works in all ten themes.',
})

const categories = computed(() => [...new Set(templates.map(t => t.category))])
const filter = ref<string>('all')
const visible = computed(() => filter.value === 'all' ? templates : templates.filter(t => t.category === filter.value))
</script>

<template>
  <div class="mx-auto w-full max-w-[90rem] px-4 py-10 sm:px-6 lg:py-14">
    <header class="grid max-w-3xl gap-3">
      <h1 class="text-3xl font-bold tracking-tight sm:text-4xl">
        Examples
      </h1>
      <p class="text-lg text-muted-foreground">
        Complete screens built only with ElfUI components and theme tokens. Open one, switch the theme from its toolbar, and
        copy what you need: the source of every screen is on GitHub.
      </p>
      <p class="text-sm text-muted-foreground">
        Every screen uses sample data. The names, orders, messages and figures are invented to show the components; in your
        app they come from your API.
      </p>
    </header>

    <ElfToggleGroup v-model="filter" type="single" variant="outline" size="sm" label="Filter examples by category" class="mt-8 flex-wrap justify-start">
      <ElfToggleGroupItem value="all">
        All
      </ElfToggleGroupItem>
      <ElfToggleGroupItem v-for="c in categories" :key="c" :value="c">
        {{ c }}
      </ElfToggleGroupItem>
    </ElfToggleGroup>

    <ul class="mt-6 grid gap-5 sm:grid-cols-2 xl:grid-cols-3" role="list">
      <li v-for="t in visible" :key="t.slug">
        <ElfCard class="h-full">
          <ElfCardHeader>
            <ElfBadge variant="secondary" class="w-fit">
              {{ t.category }}
            </ElfBadge>
            <ElfCardTitle as="h2" class="mt-2 text-lg">
              {{ t.title }}
            </ElfCardTitle>
            <ElfCardDescription>{{ t.description }}</ElfCardDescription>
          </ElfCardHeader>
          <ElfCardContent class="flex flex-wrap gap-1.5">
            <ElfBadge v-for="c in t.components" :key="c" variant="outline" class="font-normal">
              {{ c }}
            </ElfBadge>
          </ElfCardContent>
          <ElfCardFooter class="mt-auto gap-2">
            <ElfButton as-child size="sm">
              <NuxtLink :to="`/examples/${t.slug}`">
                Open <span class="sr-only">{{ t.title }}</span><ArrowRight aria-hidden="true" />
              </NuxtLink>
            </ElfButton>
            <ElfButton as-child size="sm" variant="ghost">
              <a :href="`${site.repo}/tree/main/apps/docs/app/templates/${t.slug}`" target="_blank" rel="noopener">
                <Code aria-hidden="true" /> Source <span class="sr-only">of {{ t.title }}</span>
              </a>
            </ElfButton>
          </ElfCardFooter>
        </ElfCard>
      </li>
    </ul>
  </div>
</template>
