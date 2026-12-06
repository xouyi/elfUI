<script setup lang="ts">
import { Bell, ChevronDown, ChevronUp, MessageSquare, Share2, ThumbsDown, ThumbsUp } from '@lucide/vue'
import { formatCount, initialComments } from './data'
import type { Comment, Video } from './data'
import VideoCard from './VideoCard.vue'
import VideoPlayer from './VideoPlayer.vue'

const props = defineProps<{ video: Video, upNext: Video[], subscribed: boolean, autoStart: boolean }>()
const emit = defineEmits<{ select: [id: string], toggleSubscribe: [channel: string] }>()

const autoplay = defineModel<boolean>('autoplay', { required: true })

const reaction = ref<'like' | 'dislike' | ''>('')
const expanded = ref(false)
const sort = ref<'top' | 'newest'>('top')
const comments = ref<Comment[]>(structuredClone(initialComments))
const draft = ref('')
const replyingTo = ref<number | null>(null)
const replyDraft = ref('')
let nextId = 1000

const likeCount = computed(() => props.video.likes + (reaction.value === 'like' ? 1 : 0))

const sorted = computed(() => {
  const list = [...comments.value]
  return sort.value === 'top' ? list.sort((a, b) => b.likes - a.likes) : list.sort((a, b) => b.id - a.id)
})

function addComment() {
  const text = draft.value.trim()
  if (!text) return
  comments.value.push({ id: nextId++, author: 'You', ago: 'just now', text, likes: 0, liked: false, replies: [] })
  draft.value = ''
  toast.success('Comment posted')
}

function addReply(comment: Comment) {
  const text = replyDraft.value.trim()
  if (!text) return
  comment.replies.push({ id: nextId++, author: 'You', ago: 'just now', text })
  replyDraft.value = ''
  replyingTo.value = null
}

function likeComment(comment: Comment) {
  comment.liked = !comment.liked
  comment.likes += comment.liked ? 1 : -1
}

async function share() {
  try {
    await navigator.clipboard.writeText(`https://elfstream.example/watch/${props.video.id}`)
  }
  catch {
    // The clipboard can be unavailable; the toast is still shown.
  }
  toast('Link copied to the clipboard')
}
</script>

<template>
  <div class="grid gap-6 xl:grid-cols-[minmax(0,1fr)_22rem]">
    <div class="grid min-w-0 content-start gap-4">
      <VideoPlayer :video="video" :auto-start="autoStart" @ended="autoplay && upNext[0] && emit('select', upNext[0].id)" />

      <h1 class="text-xl font-bold tracking-tight">
        {{ video.title }}
      </h1>

      <div class="flex flex-wrap items-center gap-3">
        <ElfAvatar size="lg" :label="video.channel">
          <ElfAvatarFallback :name="video.channel" />
        </ElfAvatar>
        <div class="min-w-0 flex-1">
          <p class="truncate text-sm font-semibold">
            {{ video.channel }}
          </p>
          <p class="text-xs text-muted-foreground">
            {{ video.subscribers }} subscribers
          </p>
        </div>
        <ElfButton :variant="subscribed ? 'secondary' : 'default'" @click="emit('toggleSubscribe', video.channel)">
          <Bell v-if="subscribed" aria-hidden="true" />
          {{ subscribed ? 'Subscribed' : 'Subscribe' }}
        </ElfButton>
        <div class="flex items-center gap-2">
          <ElfToggleGroup v-model="reaction" type="single" variant="outline" joined aria-label="Rate this video">
            <ElfToggleGroupItem value="like">
              <ThumbsUp aria-hidden="true" />
              <span class="sr-only">Like</span>
              <span aria-hidden="true">{{ formatCount(likeCount) }}</span>
            </ElfToggleGroupItem>
            <ElfToggleGroupItem value="dislike" aria-label="Dislike">
              <ThumbsDown aria-hidden="true" />
            </ElfToggleGroupItem>
          </ElfToggleGroup>
          <ElfButton variant="outline" @click="share">
            <Share2 aria-hidden="true" /> Share
          </ElfButton>
        </div>
      </div>

      <ElfCollapsible v-model:open="expanded" class="rounded-lg bg-muted p-3 text-sm text-foreground">
        <p class="font-semibold">
          {{ formatCount(video.views) }} views · {{ video.published }}
        </p>
        <p class="mt-1 whitespace-pre-line" :class="expanded ? '' : 'line-clamp-2'">
          {{ video.description }}
        </p>
        <ElfCollapsibleContent class="mt-3 grid gap-2">
          <p class="font-medium">
            Tags
          </p>
          <ul class="flex flex-wrap gap-1.5" role="list">
            <li v-for="tag in video.tags" :key="tag">
              <ElfBadge variant="outline">
                #{{ tag }}
              </ElfBadge>
            </li>
          </ul>
        </ElfCollapsibleContent>
        <ElfCollapsibleTrigger as-child>
          <ElfButton variant="ghost" size="sm" class="mt-2 -ml-2">
            <ChevronUp v-if="expanded" aria-hidden="true" />
            <ChevronDown v-else aria-hidden="true" />
            {{ expanded ? 'Show less' : 'Show more' }}
          </ElfButton>
        </ElfCollapsibleTrigger>
      </ElfCollapsible>

      <section aria-labelledby="comments-title" class="grid gap-4">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <h2 id="comments-title" class="flex items-center gap-2 text-base font-semibold">
            <MessageSquare class="size-4" aria-hidden="true" />
            {{ comments.length }} comments
          </h2>
          <ElfSelect v-model="sort">
            <ElfSelectTrigger class="w-40" aria-label="Sort comments">
              <ElfSelectValue />
            </ElfSelectTrigger>
            <ElfSelectContent>
              <ElfSelectItem value="top">
                Top comments
              </ElfSelectItem>
              <ElfSelectItem value="newest">
                Newest first
              </ElfSelectItem>
            </ElfSelectContent>
          </ElfSelect>
        </div>

        <form class="flex items-start gap-3" @submit.prevent="addComment">
          <ElfAvatar label="Your profile">
            <ElfAvatarFallback name="You" />
          </ElfAvatar>
          <ElfInput v-model="draft" placeholder="Add a comment" aria-label="Add a comment" class="flex-1" />
          <ElfButton type="submit" :disabled="!draft.trim()">
            Comment
          </ElfButton>
        </form>

        <ul class="grid gap-5" role="list">
          <li v-for="c in sorted" :key="c.id" class="flex gap-3">
            <ElfAvatar :label="c.author">
              <ElfAvatarFallback :name="c.author" />
            </ElfAvatar>
            <div class="grid min-w-0 flex-1 gap-1">
              <p class="text-sm">
                <span class="font-semibold">{{ c.author }}</span>
                <span class="ml-2 text-xs text-muted-foreground">{{ c.ago }}</span>
              </p>
              <p class="text-sm">
                {{ c.text }}
              </p>
              <div class="flex items-center gap-1">
                <ElfToggle :model-value="c.liked" size="sm" @update:model-value="likeComment(c)">
                  <ThumbsUp aria-hidden="true" />
                  <span class="sr-only">Like comment by {{ c.author }}</span>
                  <span class="text-xs tabular-nums" aria-hidden="true">{{ c.likes }}</span>
                </ElfToggle>
                <ElfButton variant="ghost" size="sm" :aria-expanded="replyingTo === c.id" @click="replyingTo = replyingTo === c.id ? null : c.id">
                  Reply<span class="sr-only"> to {{ c.author }}</span>
                </ElfButton>
              </div>
              <form v-if="replyingTo === c.id" class="flex items-center gap-2" @submit.prevent="addReply(c)">
                <ElfInput v-model="replyDraft" :aria-label="`Reply to ${c.author}`" placeholder="Add a reply" class="flex-1" />
                <ElfButton type="submit" size="sm" :disabled="!replyDraft.trim()">
                  Send
                </ElfButton>
              </form>
              <ul v-if="c.replies.length" class="mt-2 grid gap-3" role="list">
                <li v-for="r in c.replies" :key="r.id" class="flex gap-3">
                  <ElfAvatar size="sm" :label="r.author">
                    <ElfAvatarFallback :name="r.author" />
                  </ElfAvatar>
                  <div class="grid gap-0.5 text-sm">
                    <p>
                      <span class="font-semibold">{{ r.author }}</span>
                      <span class="ml-2 text-xs text-muted-foreground">{{ r.ago }}</span>
                    </p>
                    <p>{{ r.text }}</p>
                  </div>
                </li>
              </ul>
            </div>
          </li>
        </ul>
      </section>
    </div>

    <section aria-labelledby="up-next-title" class="grid min-w-0 content-start gap-4">
      <div class="flex items-center justify-between gap-3">
        <h2 id="up-next-title" class="text-base font-semibold">
          Up next
        </h2>
        <div class="flex items-center gap-2">
          <ElfLabel for="autoplay-switch" class="text-sm">
            Autoplay
          </ElfLabel>
          <ElfSwitch id="autoplay-switch" v-model="autoplay" />
        </div>
      </div>
      <ul class="grid gap-4" role="list">
        <li v-for="v in upNext" :key="v.id">
          <VideoCard :video="v" compact @select="emit('select', $event)" />
        </li>
      </ul>
    </section>
  </div>
</template>
