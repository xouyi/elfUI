<script setup lang="ts">
import type { Mail } from './data'
import { Archive, ArrowLeft, Reply, Send, Star, Trash2 } from '@lucide/vue'
import { formatFull, labelVariant } from './data'

const props = defineProps<{ mail: Mail | null, showBack: boolean }>()
const emit = defineEmits<{ back: [], star: [id: string], archive: [id: string], trash: [id: string], reply: [id: string, text: string] }>()

const draft = ref('')
const error = ref('')

watch(() => props.mail?.id, () => {
  draft.value = ''
  error.value = ''
})

function send() {
  if (!props.mail) return
  if (draft.value.trim().length < 2) {
    error.value = 'Write a message before sending.'
    return
  }
  error.value = ''
  emit('reply', props.mail.id, draft.value)
  draft.value = ''
}
</script>

<template>
  <section aria-label="Message" class="flex h-full min-h-0 flex-col">
    <template v-if="mail">
      <div class="flex flex-wrap items-center gap-1 border-b p-3">
        <ElfButton v-if="showBack" variant="ghost" size="sm" @click="emit('back')">
          <ArrowLeft aria-hidden="true" /> Back
        </ElfButton>
        <div class="ml-auto flex gap-1">
          <ElfButton variant="ghost" size="icon" :aria-label="mail.starred ? 'Remove star' : 'Star message'" :aria-pressed="mail.starred" @click="emit('star', mail.id)">
            <Star :class="mail.starred && 'fill-warning text-warning-text'" aria-hidden="true" />
          </ElfButton>
          <ElfButton variant="ghost" size="icon" aria-label="Archive message" @click="emit('archive', mail.id)">
            <Archive aria-hidden="true" />
          </ElfButton>
          <ElfButton variant="ghost" size="icon" aria-label="Delete message" @click="emit('trash', mail.id)">
            <Trash2 aria-hidden="true" />
          </ElfButton>
        </div>
      </div>
      <ElfScrollArea label="Message content" class="min-h-0 flex-1">
        <article class="grid gap-5 p-4 sm:p-6">
          <header class="grid gap-3">
            <h2 class="text-xl font-semibold tracking-tight">
              {{ mail.subject }}
            </h2>
            <div class="flex items-center gap-3">
              <ElfAvatar>
                <ElfAvatarFallback :name="mail.from" />
              </ElfAvatar>
              <div class="grid min-w-0 leading-tight">
                <span class="truncate font-medium">{{ mail.from }}</span>
                <span class="truncate text-xs text-muted-foreground">{{ mail.address }}</span>
              </div>
              <time class="ml-auto shrink-0 text-xs text-muted-foreground" :datetime="mail.date">{{ formatFull(mail.date) }}</time>
            </div>
            <div v-if="mail.labels.length" class="flex flex-wrap gap-1.5">
              <ElfBadge v-for="l in mail.labels" :key="l" :variant="labelVariant[l]">
                {{ l }}
              </ElfBadge>
            </div>
          </header>
          <ElfSeparator />
          <div class="grid gap-3 text-sm leading-relaxed">
            <p v-for="(p, i) in mail.body" :key="i" class="whitespace-pre-line">
              {{ p }}
            </p>
          </div>
        </article>
      </ElfScrollArea>
      <form class="grid gap-3 border-t p-3 sm:p-4" novalidate @submit.prevent="send">
        <ElfField :label="`Reply to ${mail.from}`" :error="error">
          <ElfFieldControl>
            <ElfTextarea v-model="draft" :rows="3" placeholder="Write your reply" />
          </ElfFieldControl>
        </ElfField>
        <div class="flex justify-end gap-2">
          <ElfButton type="button" variant="ghost" :disabled="!draft" @click="draft = ''">
            Discard
          </ElfButton>
          <ElfButton type="submit">
            <Send aria-hidden="true" /> Send reply
          </ElfButton>
        </div>
      </form>
    </template>
    <ElfEmpty v-else class="m-auto border-0">
      <ElfEmptyHeader>
        <ElfEmptyMedia variant="icon">
          <Reply aria-hidden="true" />
        </ElfEmptyMedia>
        <ElfEmptyTitle>Select a message</ElfEmptyTitle>
        <ElfEmptyDescription>Choose a conversation from the list to read it here.</ElfEmptyDescription>
      </ElfEmptyHeader>
    </ElfEmpty>
  </section>
</template>
