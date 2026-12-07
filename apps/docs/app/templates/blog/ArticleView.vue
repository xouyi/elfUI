<script setup lang="ts">
import type { Article } from './data'
import { ArrowLeft, Link as LinkIcon, Mail } from '@lucide/vue'
import { useEventListener } from '@vueuse/core'
import { computed, onMounted, ref } from 'vue'
import { articles, authors } from './data'

const props = defineProps<{ article: Article }>()
const emit = defineEmits<{ back: [], open: [slug: string] }>()

const author = computed(() => authors.find(a => a.id === props.article.authorId)!)
const related = computed(() =>
  articles
    .filter(a => a.slug !== props.article.slug)
    .sort((a, b) => Number(b.category === props.article.category) - Number(a.category === props.article.category))
    .slice(0, 3),
)
const authorOf = (id: string) => authors.find(a => a.id === id)!

const body = ref<HTMLElement>()
const progress = ref(0)
const activeId = ref('')

function update() {
  const el = body.value
  if (!el) return
  const rect = el.getBoundingClientRect()
  const total = rect.height - window.innerHeight * 0.6
  progress.value = total > 0 ? Math.min(100, Math.max(0, Math.round((-rect.top / total) * 100))) : 100
  let current = ''
  for (const section of props.article.sections) {
    const node = document.getElementById(section.id)
    if (node && node.getBoundingClientRect().top <= 140) current = section.id
  }
  activeId.value = current
}

onMounted(update)
useEventListener(window, 'scroll', update, { passive: true })
useEventListener(window, 'resize', update)

function jump(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

const shareUrl = computed(() => (typeof window === 'undefined' ? '' : `${window.location.origin}${window.location.pathname}#${props.article.slug}`))
async function copyLink() {
  try {
    await navigator.clipboard.writeText(shareUrl.value)
  }
  catch {
    // The clipboard can be unavailable (insecure context or denied permission); the toast still confirms the action.
  }
  toast('Link copied', { description: props.article.title })
}
const mailHref = computed(() => `mailto:?subject=${encodeURIComponent(props.article.title)}&body=${encodeURIComponent(shareUrl.value)}`)
</script>

<template>
  <div>
    <div class="fixed inset-x-0 top-0 z-40">
      <ElfProgress :model-value="progress" label="Reading progress" size="sm" class="rounded-none" />
    </div>

    <div class="mx-auto grid max-w-6xl gap-8 px-4 py-8 sm:px-6">
      <ElfButton variant="ghost" size="sm" class="w-fit" @click="emit('back')">
        <ArrowLeft aria-hidden="true" /> All articles
      </ElfButton>

      <div class="grid gap-10 lg:grid-cols-[minmax(0,1fr)_15rem]">
        <aside aria-label="Table of contents" class="lg:sticky lg:top-8 lg:col-start-2 lg:row-start-1 lg:self-start">
          <nav aria-labelledby="toc-heading">
            <h2 id="toc-heading" class="mb-3 text-sm font-semibold">
              On this page
            </h2>
            <ol class="grid gap-1 border-l text-sm">
              <li v-for="section in article.sections" :key="section.id">
                <a
                  :href="`#${section.id}`"
                  class="-ml-px block rounded-sm border-l-2 border-transparent py-1 pl-3 text-muted-foreground outline-none hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50"
                  :class="activeId === section.id && 'border-primary font-medium text-foreground'"
                  :aria-current="activeId === section.id ? 'location' : undefined"
                  @click.prevent="jump(section.id)"
                >{{ section.title }}</a>
              </li>
            </ol>
          </nav>
        </aside>

        <article ref="body" class="min-w-0 lg:col-start-1 lg:row-start-1">
          <header class="grid gap-4 border-b pb-8">
            <div class="flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
              <ElfBadge variant="secondary">
                {{ article.category }}
              </ElfBadge>
              <span>{{ article.date }}</span>
              <span aria-hidden="true">&middot;</span>
              <span>{{ article.minutes }} min read</span>
            </div>
            <h1 class="text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
              {{ article.title }}
            </h1>
            <div class="flex flex-wrap items-center justify-between gap-4">
              <div class="flex items-center gap-3 text-sm">
                <ElfAvatar>
                  <ElfAvatarFallback :name="author.name" />
                </ElfAvatar>
                <div class="grid">
                  <ElfHoverCard>
                    <ElfHoverCardTrigger as-child>
                      <a href="#author-card" class="w-fit rounded-sm font-medium underline decoration-1 underline-offset-4 outline-none hover:decoration-2 focus-visible:ring-3 focus-visible:ring-ring/50" @click.prevent="jump('author-card')">{{ author.name }}</a>
                    </ElfHoverCardTrigger>
                    <ElfHoverCardContent>
                      <div class="flex gap-3">
                        <ElfAvatar size="lg">
                          <ElfAvatarFallback :name="author.name" />
                        </ElfAvatar>
                        <div class="grid gap-1">
                          <p class="text-sm font-medium">
                            {{ author.name }}
                          </p>
                          <p class="text-xs text-muted-foreground">
                            {{ author.role }}, {{ author.location }}
                          </p>
                          <p class="text-sm text-muted-foreground">
                            {{ author.bio.split('. ')[0] }}.
                          </p>
                        </div>
                      </div>
                    </ElfHoverCardContent>
                  </ElfHoverCard>
                  <span class="text-muted-foreground">{{ author.role }}</span>
                </div>
              </div>
              <div class="flex items-center gap-2" role="group" aria-label="Share this article">
                <ElfButton variant="outline" size="sm" @click="copyLink">
                  <LinkIcon aria-hidden="true" /> Copy link
                </ElfButton>
                <ElfButton as-child variant="outline" size="sm">
                  <a :href="mailHref"><Mail aria-hidden="true" /> Email</a>
                </ElfButton>
              </div>
            </div>
          </header>

          <div class="grid gap-8 pt-8">
            <div class="aspect-[21/9] rounded-lg border" :class="article.cover" role="img" :aria-label="`Cover illustration for ${article.title}`" />
            <ElfMarkdown :source="article.intro" class="text-lg" />
            <section v-for="section in article.sections" :id="section.id" :key="section.id" class="scroll-mt-8">
              <ElfMarkdown :source="`## ${section.title}\n\n${section.body}`" code-block />
            </section>
          </div>
        </article>
      </div>

      <section id="author-card" aria-labelledby="author-heading" class="scroll-mt-8">
        <h2 id="author-heading" class="sr-only">
          About the author
        </h2>
        <ElfCard class="max-w-3xl">
          <ElfCardContent class="flex flex-col gap-4 sm:flex-row">
            <ElfAvatar size="xl">
              <ElfAvatarFallback :name="author.name" />
            </ElfAvatar>
            <div class="grid gap-1">
              <p class="text-lg font-semibold">
                {{ author.name }}
              </p>
              <p class="text-sm text-muted-foreground">
                {{ author.role }}, {{ author.location }}
              </p>
              <p class="mt-1 max-w-prose text-sm">
                {{ author.bio }}
              </p>
            </div>
          </ElfCardContent>
        </ElfCard>
      </section>

      <section aria-labelledby="related-heading" class="grid gap-4">
        <h2 id="related-heading" class="text-xl font-semibold">
          Keep reading
        </h2>
        <ul class="grid gap-4 md:grid-cols-3">
          <li v-for="item in related" :key="item.slug">
            <ElfCard class="h-full gap-3 overflow-hidden pt-0">
              <div class="aspect-[16/7] border-b" :class="item.cover" aria-hidden="true" />
              <ElfCardHeader>
                <p class="text-xs text-muted-foreground">
                  {{ item.category }} &middot; {{ item.minutes }} min read
                </p>
                <ElfCardTitle class="leading-snug">
                  <button type="button" class="rounded-sm text-left underline decoration-1 underline-offset-4 outline-none hover:decoration-2 focus-visible:ring-3 focus-visible:ring-ring/50" @click="emit('open', item.slug)">
                    {{ item.title }}
                  </button>
                </ElfCardTitle>
                <ElfCardDescription>By {{ authorOf(item.authorId).name }}</ElfCardDescription>
              </ElfCardHeader>
            </ElfCard>
          </li>
        </ul>
      </section>
    </div>
  </div>
</template>
