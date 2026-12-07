<script setup lang="ts">
import { AtSign, CheckCheck, Heart, ImagePlus, MessageCircle, UserPlus } from '@lucide/vue'
import { initialNotices, initialPosts, morePosts, personOf, suggestions, trending } from './data'
import type { Notice, Post } from './data'
import PostCard from './PostCard.vue'

const MAX = 280

const posts = ref<Post[]>(structuredClone(initialPosts))
const notices = ref<Notice[]>(structuredClone(initialNotices))
const following = ref<string[]>(['lale', 'baris', 'nehir', 'tolga'])
const tab = ref('for-you')
const draft = ref('')
const withArt = ref(false)
const loading = ref(false)
const loaded = ref(0)
const pool = ref<Post[]>(structuredClone(morePosts))
let nextId = 100
let timer: ReturnType<typeof setTimeout> | undefined

const unread = computed(() => notices.value.filter(n => n.unread).length)
const visible = computed(() => tab.value === 'following' ? posts.value.filter(p => following.value.includes(p.author) || p.author === 'you') : posts.value)
const remaining = computed(() => 5 - loaded.value)
const left = computed(() => MAX - draft.value.length)

const noticeIcon = { like: Heart, follow: UserPlus, comment: MessageCircle, mention: AtSign }

function publish() {
  const text = draft.value.trim()
  if (!text || text.length > MAX) return
  posts.value.unshift({
    id: nextId++,
    author: 'you',
    ago: 'now',
    text,
    art: withArt.value ? 'bg-linear-to-br from-primary/50 to-info/40' : undefined,
    likes: 0,
    liked: false,
    shares: 0,
    comments: [],
  })
  draft.value = ''
  withArt.value = false
  tab.value = 'for-you'
  toast.success('Your post is live')
}

function loadMore() {
  loading.value = true
  timer = setTimeout(() => {
    const batch = pool.value.splice(0, 2)
    posts.value.push(...batch.map(p => ({ ...p, id: p.id + loaded.value * 100 })))
    loaded.value += 1
    loading.value = false
    if (!pool.value.length) {
      pool.value = structuredClone(morePosts)
    }
  }, 1000)
}

function like(post: Post) {
  post.liked = !post.liked
  post.likes += post.liked ? 1 : -1
}

function vote(post: Post, optionId: string) {
  const option = post.poll?.options.find(o => o.id === optionId)
  if (option) option.votes += 1
}

function share(post: Post) {
  post.shares += 1
  toast('Post shared to your followers')
}

let commentId = 9000
function comment(post: Post, text: string) {
  post.comments.push({ id: commentId++, author: 'you', text, ago: 'now' })
}

function toggleFollow(id: string) {
  const on = following.value.includes(id)
  following.value = on ? following.value.filter(x => x !== id) : [...following.value, id]
  toast(on ? `Unfollowed ${personOf(id).name}` : `Following ${personOf(id).name}`)
}

function markAllRead() {
  notices.value.forEach(n => n.unread = false)
}

onBeforeUnmount(() => clearTimeout(timer))
</script>

<template>
  <div class="min-h-dvh bg-background text-foreground">
    <header class="sticky top-0 z-30 border-b bg-background/90 backdrop-blur">
      <div class="mx-auto flex h-14 max-w-6xl items-center justify-between gap-3 px-4">
        <span class="flex items-center gap-2 font-bold tracking-tight">
          <span class="grid size-8 place-items-center rounded-md bg-primary text-sm text-primary-foreground" aria-hidden="true">E</span>
          Elfcircle
        </span>
        <ElfAvatar label="Your account">
          <ElfAvatarFallback name="You" />
        </ElfAvatar>
      </div>
    </header>

    <div class="mx-auto grid max-w-6xl gap-6 px-4 pt-6 pb-24 lg:grid-cols-[16rem_minmax(0,1fr)] xl:grid-cols-[16rem_minmax(0,1fr)_18rem]">
      <aside aria-label="Your profile" class="lg:sticky lg:top-20 lg:self-start">
        <ElfCard class="gap-0 overflow-hidden py-0">
          <div class="h-20 bg-linear-to-br from-primary/50 to-accent" aria-hidden="true" />
          <ElfCardContent class="px-4 pb-4">
            <ElfAvatar size="xl" class="-mt-8 border-4 border-card" label="Your profile picture">
              <ElfAvatarFallback name="You" />
            </ElfAvatar>
            <p class="mt-2 font-semibold">
              Alex Morgan
            </p>
            <p class="text-sm text-muted-foreground">
              @you
            </p>
            <p class="mt-2 text-sm">
              {{ personOf('you').bio }}
            </p>
            <dl class="mt-4 grid grid-cols-3 gap-2 text-center">
              <div>
                <dt class="text-xs text-muted-foreground">
                  Posts
                </dt>
                <dd class="font-semibold tabular-nums">
                  {{ 212 + posts.filter(p => p.author === 'you').length }}
                </dd>
              </div>
              <div>
                <dt class="text-xs text-muted-foreground">
                  Followers
                </dt>
                <dd class="font-semibold tabular-nums">
                  1,284
                </dd>
              </div>
              <div>
                <dt class="text-xs text-muted-foreground">
                  Following
                </dt>
                <dd class="font-semibold tabular-nums">
                  {{ following.length + 160 }}
                </dd>
              </div>
            </dl>
          </ElfCardContent>
        </ElfCard>
      </aside>

      <main class="min-w-0">
        <h1 class="sr-only">
          Home feed
        </h1>
        <ElfCard class="gap-3 py-4">
          <ElfCardContent class="grid gap-3 px-4">
            <form class="grid gap-3" @submit.prevent="publish">
              <div class="flex gap-3">
                <ElfAvatar size="lg" label="Your profile picture">
                  <ElfAvatarFallback name="You" />
                </ElfAvatar>
                <ElfTextarea v-model="draft" :rows="2" auto-resize placeholder="What is happening?" aria-label="Write a post" :invalid="left < 0" class="max-h-48 flex-1" />
              </div>
              <div v-if="withArt" class="aspect-video max-h-32 w-full rounded-lg border bg-linear-to-br from-primary/50 to-info/40 sm:ml-13 sm:w-auto" role="img" aria-label="Image preview" />
              <div class="flex items-center justify-between gap-2">
                <ElfToggle v-model="withArt" size="sm" aria-label="Attach an image">
                  <ImagePlus aria-hidden="true" /> Image
                </ElfToggle>
                <div class="flex items-center gap-3">
                  <span class="text-xs tabular-nums" :class="left < 0 ? 'text-destructive-text' : 'text-muted-foreground'" role="status">{{ left }}<span class="sr-only"> characters left</span></span>
                  <ElfButton type="submit" :disabled="!draft.trim() || left < 0">
                    Post
                  </ElfButton>
                </div>
              </div>
            </form>
          </ElfCardContent>
        </ElfCard>

        <ElfTabs v-model="tab" class="mt-6 gap-4">
          <ElfTabsList aria-label="Feed sections" class="w-full">
            <ElfTabsTrigger value="for-you" class="flex-1">
              For you
            </ElfTabsTrigger>
            <ElfTabsTrigger value="following" class="flex-1">
              Following
            </ElfTabsTrigger>
            <ElfTabsTrigger value="notifications" class="flex-1 gap-2">
              Notifications
              <ElfBadge v-if="unread" class="px-1.5">
                {{ unread }}<span class="sr-only"> unread</span>
              </ElfBadge>
            </ElfTabsTrigger>
          </ElfTabsList>

          <ElfTabsContent v-for="t in ['for-you', 'following']" :key="t" :value="t" class="grid gap-4">
            <PostCard v-for="p in visible" :key="p.id" :post="p" @like="like(p)" @vote="vote(p, $event)" @share="share(p)" @comment="comment(p, $event)" />
            <ElfEmpty v-if="!visible.length">
              <ElfEmptyHeader>
                <ElfEmptyTitle>No posts from people you follow</ElfEmptyTitle>
                <ElfEmptyDescription>This tab shows posts from the people you follow. Follow someone from the suggestions to fill it.</ElfEmptyDescription>
              </ElfEmptyHeader>
              <ElfEmptyContent>
                <ElfButton variant="outline" size="sm" @click="tab = 'for-you'">
                  Back to For you
                </ElfButton>
              </ElfEmptyContent>
            </ElfEmpty>
            <div class="flex justify-center py-2">
              <ElfButton v-if="remaining > 0" variant="outline" :loading="loading" @click="loadMore">
                {{ loading ? 'Loading' : 'Load more' }}
              </ElfButton>
              <p v-else class="flex items-center gap-2 text-sm text-muted-foreground">
                <CheckCheck class="size-4" aria-hidden="true" /> You are all caught up.
              </p>
            </div>
          </ElfTabsContent>

          <ElfTabsContent value="notifications" class="grid gap-3">
            <div class="flex items-center justify-between gap-2">
              <h2 class="text-base font-semibold">
                Notifications
              </h2>
              <ElfButton variant="ghost" size="sm" :disabled="!unread" @click="markAllRead">
                <CheckCheck aria-hidden="true" /> Mark all as read
              </ElfButton>
            </div>
            <ul class="grid gap-2" role="list">
              <li v-for="n in notices" :key="n.id">
                <ElfCard class="py-3" :class="n.unread && 'border-primary'">
                  <ElfCardContent class="flex items-center gap-3 px-4">
                    <component :is="noticeIcon[n.kind]" class="size-5 shrink-0 text-primary" aria-hidden="true" />
                    <p class="min-w-0 flex-1 text-sm">
                      <span class="font-semibold">{{ personOf(n.who).name }}</span> {{ n.text }}
                      <span class="block text-xs text-muted-foreground">{{ n.ago }} ago</span>
                    </p>
                    <ElfBadge v-if="n.unread" variant="secondary">
                      New
                    </ElfBadge>
                  </ElfCardContent>
                </ElfCard>
              </li>
            </ul>
          </ElfTabsContent>
        </ElfTabs>
      </main>

      <aside aria-label="Discover" class="grid content-start gap-4 lg:col-start-2 xl:sticky xl:top-20 xl:col-start-3 xl:self-start">
        <ElfCard class="gap-3 py-4">
          <ElfCardHeader class="px-4">
            <ElfCardTitle as="h2" class="text-base">
              Trending
            </ElfCardTitle>
            <ElfCardDescription>Most posted tags in the last 24 hours</ElfCardDescription>
          </ElfCardHeader>
          <ElfCardContent class="px-4">
            <ul class="grid gap-3" role="list">
              <li v-for="(t, i) in trending" :key="t.tag" class="text-sm">
                <p class="font-semibold">
                  <span class="text-muted-foreground tabular-nums">{{ i + 1 }}.</span> #{{ t.tag }}
                </p>
                <p class="text-xs text-muted-foreground">
                  {{ t.posts }} posts
                </p>
              </li>
            </ul>
          </ElfCardContent>
        </ElfCard>

        <ElfCard class="gap-3 py-4">
          <ElfCardHeader class="px-4">
            <ElfCardTitle as="h2" class="text-base">
              Who to follow
            </ElfCardTitle>
          </ElfCardHeader>
          <ElfCardContent class="px-4">
            <ul class="grid gap-3" role="list">
              <li v-for="id in suggestions" :key="id" class="flex items-center gap-3">
                <ElfAvatar :label="personOf(id).name">
                  <ElfAvatarFallback :name="personOf(id).name" />
                </ElfAvatar>
                <div class="min-w-0 flex-1 text-sm">
                  <p class="truncate font-semibold">
                    {{ personOf(id).name }}
                  </p>
                  <p class="truncate text-xs text-muted-foreground">
                    {{ personOf(id).handle }}
                  </p>
                </div>
                <ElfButton size="sm" :variant="following.includes(id) ? 'outline' : 'default'" :aria-pressed="following.includes(id)" @click="toggleFollow(id)">
                  {{ following.includes(id) ? 'Following' : 'Follow' }}<span class="sr-only"> {{ personOf(id).name }}</span>
                </ElfButton>
              </li>
            </ul>
          </ElfCardContent>
        </ElfCard>
      </aside>
    </div>
  </div>
</template>
