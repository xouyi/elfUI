<script setup lang="ts">
import { ArrowLeft, Menu, Search, Video as VideoIcon } from '@lucide/vue'
import { categories, videos } from './data'
import type { Category, NavItem } from './data'
import NavList from './NavList.vue'
import VideoCard from './VideoCard.vue'
import WatchView from './WatchView.vue'

const section = ref<NavItem['key']>('home')
const category = ref<Category>('All')
const query = ref('')
const watching = ref<string | null>(null)
const autoplay = ref(true)
const autoStart = ref(false)
const subscribed = ref<string[]>(['Bench & Bevel'])
const menuOpen = ref(false)

const current = computed(() => videos.find(v => v.id === watching.value))

const visible = computed(() => {
  const q = query.value.trim().toLowerCase()
  let list = videos.filter(v =>
    (category.value === 'All' || v.category === category.value)
    && (!q || v.title.toLowerCase().includes(q) || v.channel.toLowerCase().includes(q)),
  )
  if (section.value === 'subscriptions') list = list.filter(v => subscribed.value.includes(v.channel))
  if (section.value === 'trending') list = [...list].sort((a, b) => b.views - a.views)
  return list
})

const upNext = computed(() => videos.filter(v => v.id !== watching.value).slice(0, 8))

const heading = computed(() => ({ home: 'Recommended for you', trending: 'Trending now', subscriptions: 'From your subscriptions' })[section.value])

function open(id: string, viaAutoplay = false) {
  autoStart.value = viaAutoplay
  watching.value = id
  window.scrollTo({ top: 0 })
}

function go(key: NavItem['key']) {
  section.value = key
  watching.value = null
  menuOpen.value = false
}

function channelFilter(name: string) {
  query.value = name
  watching.value = null
  section.value = 'home'
  menuOpen.value = false
}

function toggleSubscribe(channel: string) {
  const on = subscribed.value.includes(channel)
  subscribed.value = on ? subscribed.value.filter(c => c !== channel) : [...subscribed.value, channel]
  toast(on ? `Unsubscribed from ${channel}` : `Subscribed to ${channel}`)
}

function onCategory(value: unknown) {
  category.value = (value || 'All') as Category
}
</script>

<template>
  <div class="flex min-h-dvh flex-col bg-background text-foreground">
    <header class="sticky top-0 z-30 flex h-14 items-center gap-2 border-b bg-background/90 px-3 backdrop-blur sm:gap-4 sm:px-4">
      <ElfSheet v-model:open="menuOpen">
        <ElfSheetTrigger as-child>
          <ElfButton variant="ghost" size="icon" class="lg:hidden" aria-label="Open navigation">
            <Menu aria-hidden="true" />
          </ElfButton>
        </ElfSheetTrigger>
        <ElfSheetContent side="left" class="p-0">
          <ElfSheetHeader class="border-b">
            <ElfSheetTitle>Elfstream</ElfSheetTitle>
            <ElfSheetDescription>Browse your videos and subscriptions.</ElfSheetDescription>
          </ElfSheetHeader>
          <nav aria-label="Mobile navigation">
            <NavList :active="section" :subscriptions="subscribed" @select="go" @channel="channelFilter" />
          </nav>
        </ElfSheetContent>
      </ElfSheet>

      <button type="button" class="flex items-center gap-2 rounded-md font-bold tracking-tight outline-none focus-visible:ring-3 focus-visible:ring-ring/50" @click="go('home')">
        <span class="grid size-8 place-items-center rounded-md bg-primary text-primary-foreground"><VideoIcon class="size-4" aria-hidden="true" /></span>
        <span class="hidden sm:inline">Elfstream</span>
        <span class="sr-only sm:hidden">Elfstream home</span>
      </button>

      <form role="search" class="mx-auto w-full max-w-xl" @submit.prevent>
        <ElfInputGroup>
          <ElfInputGroupAddon>
            <Search aria-hidden="true" />
          </ElfInputGroupAddon>
          <ElfInput v-model="query" type="search" placeholder="Search videos and channels" aria-label="Search videos and channels" @input="watching = null" />
        </ElfInputGroup>
      </form>

      <ElfAvatar label="Your account" class="shrink-0">
        <ElfAvatarFallback name="You" />
      </ElfAvatar>
    </header>

    <div class="flex flex-1">
      <aside class="sticky top-14 hidden h-[calc(100dvh-3.5rem)] w-60 shrink-0 overflow-y-auto border-r lg:block">
        <nav aria-label="Primary">
          <NavList :active="section" :subscriptions="subscribed" @select="go" @channel="channelFilter" />
        </nav>
      </aside>

      <main id="main" class="min-w-0 flex-1 px-4 pt-4 pb-24 sm:px-6">
        <template v-if="current">
          <ElfButton variant="ghost" size="sm" class="mb-3 -ml-2" @click="watching = null">
            <ArrowLeft aria-hidden="true" /> Back to videos
          </ElfButton>
          <WatchView
            :key="current.id"
            v-model:autoplay="autoplay"
            :video="current"
            :up-next="upNext"
            :subscribed="subscribed.includes(current.channel)"
            :auto-start="autoStart"
            @select="open($event, true)"
            @toggle-subscribe="toggleSubscribe"
          />
        </template>
        <template v-else>
          <div class="-mx-4 overflow-x-auto px-4 pb-3 sm:mx-0 sm:px-0">
            <ElfToggleGroup :model-value="category" type="single" variant="outline" size="sm" class="w-max flex-nowrap" aria-label="Filter by category" @update:model-value="onCategory">
              <ElfToggleGroupItem v-for="c in categories" :key="c" :value="c">
                {{ c }}
              </ElfToggleGroupItem>
            </ElfToggleGroup>
          </div>
          <h1 class="mt-2 mb-4 text-xl font-bold tracking-tight">
            {{ heading }}
          </h1>
          <ul v-if="visible.length" class="grid gap-x-4 gap-y-8 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4" role="list">
            <li v-for="v in visible" :key="v.id">
              <VideoCard :video="v" @select="open($event)" />
            </li>
          </ul>
          <ElfEmpty v-else class="mt-10">
            <ElfEmptyHeader>
              <ElfEmptyMedia variant="icon">
                <Search aria-hidden="true" />
              </ElfEmptyMedia>
              <ElfEmptyTitle>{{ section === 'subscriptions' && !subscribed.length ? 'No subscriptions yet' : 'No videos match' }}</ElfEmptyTitle>
              <ElfEmptyDescription>
                {{ section === 'subscriptions' && !subscribed.length ? 'Subscribe to a channel from one of its videos to see its uploads here.' : 'Nothing fits this search and category together.' }}
              </ElfEmptyDescription>
            </ElfEmptyHeader>
            <ElfEmptyContent>
              <ElfButton v-if="section === 'subscriptions' && !subscribed.length" variant="outline" @click="go('home')">
                Browse videos
              </ElfButton>
              <ElfButton v-else variant="outline" @click="query = ''; category = 'All'">
                Clear search and category
              </ElfButton>
            </ElfEmptyContent>
          </ElfEmpty>
        </template>
      </main>
    </div>
  </div>
</template>
