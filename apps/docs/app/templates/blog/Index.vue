<script setup lang="ts">
import type { Category } from './data'
import { Search } from '@lucide/vue'
import { computed, ref, watch } from 'vue'
import ArticleView from './ArticleView.vue'
import { articles, authors, categories } from './data'

const search = ref('')
const category = ref<'all' | Category>('all')
const openSlug = ref<string | null>(null)

const filtered = computed(() => {
  const query = search.value.trim().toLowerCase()
  return articles.filter(a =>
    (category.value === 'all' || a.category === category.value)
    && (!query || `${a.title} ${a.excerpt} ${a.category}`.toLowerCase().includes(query)),
  )
})
const current = computed(() => articles.find(a => a.slug === openSlug.value) ?? null)
const authorOf = (id: string) => authors.find(a => a.id === id)!

function setCategory(value: string | undefined) {
  category.value = (value || 'all') as 'all' | Category
}

watch(openSlug, () => {
  if (typeof window !== 'undefined') window.scrollTo({ top: 0 })
})
</script>

<template>
  <div class="min-h-dvh bg-background pb-24 text-foreground">
    <header class="border-b">
      <div class="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <button type="button" class="rounded-sm text-lg font-semibold tracking-tight outline-none focus-visible:ring-3 focus-visible:ring-ring/50" @click="openSlug = null">
          Fieldnotes
        </button>
        <p class="text-sm text-muted-foreground">
          Notes on building software and teams
        </p>
      </div>
    </header>

    <main>
      <ArticleView v-if="current" :key="current.slug" :article="current" @back="openSlug = null" @open="openSlug = $event" />

      <div v-else class="mx-auto grid max-w-6xl gap-8 px-4 py-10 sm:px-6">
        <div class="grid gap-2">
          <h1 class="text-4xl font-semibold tracking-tight">
            Articles
          </h1>
          <p class="max-w-xl text-muted-foreground">
            Practical writing from the people who build and run the product.
          </p>
        </div>

        <div class="flex flex-wrap items-center gap-3">
          <ElfInputGroup class="w-full sm:max-w-xs">
            <ElfInputGroupAddon>
              <Search aria-hidden="true" />
            </ElfInputGroupAddon>
            <ElfInput v-model="search" type="search" placeholder="Search articles" aria-label="Search articles" />
          </ElfInputGroup>
          <ElfToggleGroup :model-value="category" type="single" variant="outline" aria-label="Filter by category" class="flex-wrap" @update:model-value="setCategory($event as string | undefined)">
            <ElfToggleGroupItem value="all">
              All
            </ElfToggleGroupItem>
            <ElfToggleGroupItem v-for="item in categories" :key="item" :value="item">
              {{ item }}
            </ElfToggleGroupItem>
          </ElfToggleGroup>
        </div>

        <h2 class="sr-only" aria-live="polite">
          {{ filtered.length }} {{ filtered.length === 1 ? 'article' : 'articles' }}
        </h2>
        <ul v-if="filtered.length" class="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <li v-for="(article, index) in filtered" :key="article.slug" :class="index === 0 && category === 'all' && !search ? 'md:col-span-2 lg:col-span-3' : ''">
            <ElfCard class="h-full gap-0 overflow-hidden py-0" :class="index === 0 && category === 'all' && !search ? 'lg:flex-row' : ''">
              <div class="aspect-[16/9] border-b" :class="[article.cover, index === 0 && category === 'all' && !search ? 'lg:aspect-auto lg:w-1/2 lg:border-r lg:border-b-0' : '']" aria-hidden="true" />
              <div class="grid flex-1 content-start gap-3 p-6">
                <div class="flex items-center gap-2 text-xs text-muted-foreground">
                  <ElfBadge variant="secondary">
                    {{ article.category }}
                  </ElfBadge>
                  <span>{{ article.date }}</span>
                  <span aria-hidden="true">&middot;</span>
                  <span>{{ article.minutes }} min read</span>
                </div>
                <h3 class="text-xl leading-snug font-semibold text-balance">
                  <button type="button" class="rounded-sm text-left underline decoration-1 underline-offset-4 outline-none hover:decoration-2 focus-visible:ring-3 focus-visible:ring-ring/50" @click="openSlug = article.slug">
                    {{ article.title }}
                  </button>
                </h3>
                <p class="text-sm text-muted-foreground">
                  {{ article.excerpt }}
                </p>
                <div class="mt-2 flex items-center gap-2 text-sm">
                  <ElfAvatar size="sm">
                    <ElfAvatarFallback :name="authorOf(article.authorId).name" />
                  </ElfAvatar>
                  {{ authorOf(article.authorId).name }}
                </div>
              </div>
            </ElfCard>
          </li>
        </ul>
        <ElfEmpty v-else>
          <ElfEmptyHeader>
            <ElfEmptyMedia variant="icon">
              <Search />
            </ElfEmptyMedia>
            <ElfEmptyTitle>No articles found</ElfEmptyTitle>
            <ElfEmptyDescription>Try another search term or pick a different category.</ElfEmptyDescription>
          </ElfEmptyHeader>
          <ElfEmptyContent>
            <ElfButton variant="outline" @click="search = ''; category = 'all'">
              Reset filters
            </ElfButton>
          </ElfEmptyContent>
        </ElfEmpty>
      </div>
    </main>
  </div>
</template>
