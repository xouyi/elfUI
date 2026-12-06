<script setup lang="ts">
import { Heart, MessageCircle, Repeat2, Send } from '@lucide/vue'
import { personOf } from './data'
import type { Post } from './data'

const props = defineProps<{ post: Post }>()
const emit = defineEmits<{ like: [], vote: [optionId: string], share: [], comment: [text: string] }>()

const author = computed(() => personOf(props.post.author))
const open = ref(false)
const draft = ref('')
const voted = ref<string | null>(null)

const totalVotes = computed(() => (props.post.poll?.options.reduce((sum, o) => sum + o.votes, 0) ?? 0))

function percent(votes: number) {
  return totalVotes.value ? Math.round((votes / totalVotes.value) * 100) : 0
}

function vote(optionId: string) {
  if (voted.value) return
  voted.value = optionId
  emit('vote', optionId)
}

function addComment() {
  const text = draft.value.trim()
  if (!text) return
  emit('comment', text)
  draft.value = ''
}
</script>

<template>
  <article :aria-labelledby="`post-${post.id}-author`">
    <ElfCard class="gap-3 py-4">
      <ElfCardContent class="flex gap-3 px-4">
        <ElfAvatar size="lg" :label="author.name">
          <ElfAvatarFallback :name="author.name" />
        </ElfAvatar>
        <div class="grid min-w-0 flex-1 gap-3">
          <p class="flex flex-wrap items-baseline gap-x-2 text-sm">
            <span :id="`post-${post.id}-author`" class="font-semibold">{{ author.name }}</span>
            <span class="text-muted-foreground">{{ author.handle }} · {{ post.ago }}</span>
          </p>
          <p class="text-sm leading-relaxed break-words">
            {{ post.text }}
          </p>

          <div v-if="post.art" class="aspect-video rounded-lg border" :class="post.art" role="img" :aria-label="`Illustration shared by ${author.name}`" />

          <div v-if="post.poll" class="grid gap-2 rounded-lg border p-3">
            <p class="text-sm font-medium">
              {{ post.poll.question }}
            </p>
            <ul class="grid gap-2" role="list">
              <li v-for="o in post.poll.options" :key="o.id">
                <ElfButton v-if="!voted" variant="outline" class="w-full justify-start" @click="vote(o.id)">
                  {{ o.label }}
                </ElfButton>
                <div v-else class="grid gap-1">
                  <div class="flex justify-between gap-2 text-sm">
                    <span :class="voted === o.id && 'font-semibold'">{{ o.label }}<span v-if="voted === o.id" class="sr-only"> (your vote)</span></span>
                    <span class="text-muted-foreground tabular-nums">{{ percent(o.votes) }}%</span>
                  </div>
                  <ElfProgress :model-value="percent(o.votes)" :label="`${o.label}: ${percent(o.votes)} percent`" size="sm" />
                </div>
              </li>
            </ul>
            <p class="text-xs text-muted-foreground">
              {{ totalVotes }} votes
            </p>
          </div>

          <ElfCollapsible v-model:open="open">
            <div class="flex items-center gap-1 -ml-2">
              <ElfToggle :model-value="post.liked" size="sm" :aria-label="`Like, ${post.likes} likes`" @update:model-value="emit('like')">
                <Heart :class="post.liked && 'fill-current'" aria-hidden="true" />
                <span class="tabular-nums" aria-hidden="true">{{ post.likes }}</span>
              </ElfToggle>
              <ElfCollapsibleTrigger as-child>
                <ElfButton variant="ghost" size="sm" :aria-label="`${open ? 'Hide' : 'Show'} comments, ${post.comments.length} comments`">
                  <MessageCircle aria-hidden="true" />
                  <span class="tabular-nums" aria-hidden="true">{{ post.comments.length }}</span>
                </ElfButton>
              </ElfCollapsibleTrigger>
              <ElfButton variant="ghost" size="sm" :aria-label="`Share, ${post.shares} shares`" @click="emit('share')">
                <Repeat2 aria-hidden="true" />
                <span class="tabular-nums" aria-hidden="true">{{ post.shares }}</span>
              </ElfButton>
            </div>
            <ElfCollapsibleContent class="mt-2 grid gap-3 border-t pt-3">
              <ul v-if="post.comments.length" class="grid gap-3" role="list">
                <li v-for="c in post.comments" :key="c.id" class="flex gap-2">
                  <ElfAvatar size="sm" :label="personOf(c.author).name">
                    <ElfAvatarFallback :name="personOf(c.author).name" />
                  </ElfAvatar>
                  <p class="min-w-0 text-sm">
                    <span class="font-semibold">{{ personOf(c.author).name }}</span>
                    <span class="ml-2 text-xs text-muted-foreground">{{ c.ago }}</span>
                    <span class="block break-words">{{ c.text }}</span>
                  </p>
                </li>
              </ul>
              <form class="flex items-center gap-2" @submit.prevent="addComment">
                <ElfInput v-model="draft" :aria-label="`Reply to ${author.name}`" placeholder="Write a reply" class="flex-1" />
                <ElfButton type="submit" size="icon" aria-label="Send reply" :disabled="!draft.trim()">
                  <Send aria-hidden="true" />
                </ElfButton>
              </form>
            </ElfCollapsibleContent>
          </ElfCollapsible>
        </div>
      </ElfCardContent>
    </ElfCard>
  </article>
</template>
