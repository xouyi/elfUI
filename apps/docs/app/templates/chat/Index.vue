<script setup lang="ts">
import { Hash, Menu, Paperclip, SendHorizontal, Smile, Users, X } from '@lucide/vue'
import { emojis, initialConversations, initialMessages, me, memberOf, replies } from './data'
import type { Message } from './data'
import MembersPanel from './MembersPanel.vue'
import MessageItem from './MessageItem.vue'
import Presence from './Presence.vue'
import Sidebar from './Sidebar.vue'

const conversations = ref(structuredClone(initialConversations))
const messages = ref(structuredClone(initialMessages))
const activeId = ref('general')
const draft = ref('')
const replyTo = ref<Message | null>(null)
const attachment = ref<{ name: string, size: string } | null>(null)
const typing = ref('')
const menuOpen = ref(false)
const membersOpen = ref(false)
const searchOpen = ref(false)
const emojiOpen = ref(false)
const log = ref<HTMLElement | null>(null)
const composer = ref<HTMLElement | null>(null)

let nextId = 5000
const timers: ReturnType<typeof setTimeout>[] = []

const active = computed(() => conversations.value.find(c => c.id === activeId.value)!)
const thread = computed(() => messages.value[activeId.value] ?? [])
const peer = computed(() => (active.value.member ? memberOf(active.value.member) : null))

function scrollDown() {
  nextTick(() => {
    if (log.value) log.value.scrollTop = log.value.scrollHeight
  })
}

function open(id: string) {
  activeId.value = id
  const c = conversations.value.find(x => x.id === id)
  if (c) c.unread = 0
  replyTo.value = null
  typing.value = ''
  menuOpen.value = false
  scrollDown()
}

function parentOf(message: Message) {
  return message.replyTo ? thread.value.find(x => x.id === message.replyTo) : undefined
}

function now() {
  return new Date().toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' })
}

function send() {
  const text = draft.value.trim()
  if (!text && !attachment.value) return
  const convo = activeId.value
  messages.value[convo] = [...thread.value, {
    id: nextId++,
    author: me,
    day: 'Today',
    time: now(),
    text: text || 'Shared a file',
    reactions: [],
    replyTo: replyTo.value?.id,
    attachment: attachment.value ?? undefined,
  }]
  draft.value = ''
  replyTo.value = null
  attachment.value = null
  scrollDown()

  // A teammate answers after a short typing indicator.
  const other = peer.value?.id ?? ['elif', 'kerem', 'defne'][Math.floor(Math.random() * 3)]!
  timers.push(setTimeout(() => {
    typing.value = memberOf(other).name
    scrollDown()
  }, 700))
  timers.push(setTimeout(() => {
    typing.value = ''
    messages.value[convo] = [...(messages.value[convo] ?? []), {
      id: nextId++,
      author: other,
      day: 'Today',
      time: now(),
      text: replies[Math.floor(Math.random() * replies.length)]!,
      reactions: [],
    }]
    scrollDown()
  }, 2800))
}

function onKeydown(event: KeyboardEvent) {
  if (event.key === 'Enter' && !event.shiftKey) {
    event.preventDefault()
    send()
  }
}

function react(message: Message, emoji: string) {
  const existing = message.reactions.find(r => r.emoji === emoji)
  if (!existing) {
    message.reactions.push({ emoji, count: 1, mine: true })
  }
  else if (existing.mine) {
    existing.count -= 1
    existing.mine = false
    if (existing.count <= 0) message.reactions = message.reactions.filter(r => r.emoji !== emoji)
  }
  else {
    existing.count += 1
    existing.mine = true
  }
}

function startReply(message: Message) {
  replyTo.value = message
  composer.value?.querySelector('textarea')?.focus()
}

function addEmoji(emoji: string) {
  draft.value += emoji
  emojiOpen.value = false
}

function attach() {
  attachment.value = { name: 'sketch-v2.png', size: '312 KB' }
  toast('Attached sketch-v2.png')
}

function jump(id: string) {
  searchOpen.value = false
  open(id)
}

const searchable = computed(() => Object.entries(messages.value).flatMap(([convo, list]) =>
  list.filter(x => x.text.length > 20).slice(0, 3).map(x => ({ convo, message: x }))))

onMounted(() => {
  scrollDown()
  // A new message lands in another channel to show unread counts live.
  timers.push(setTimeout(() => {
    if (activeId.value !== 'random') {
      const random = conversations.value.find(c => c.id === 'random')
      if (random) random.unread += 1
    }
  }, 8000))
})
onBeforeUnmount(() => timers.forEach(clearTimeout))

function onShortcut(event: KeyboardEvent) {
  if (event.key.toLowerCase() === 'k' && (event.metaKey || event.ctrlKey)) {
    event.preventDefault()
    searchOpen.value = !searchOpen.value
  }
}
onMounted(() => window.addEventListener('keydown', onShortcut))
onBeforeUnmount(() => window.removeEventListener('keydown', onShortcut))
</script>

<template>
  <div class="flex h-dvh bg-background text-foreground">
    <aside class="hidden w-72 shrink-0 flex-col overflow-y-auto border-r pb-16 md:flex">
      <div class="px-5 pt-4 text-lg font-bold tracking-tight">
        Elfchat
      </div>
      <nav aria-label="Conversations">
        <Sidebar :conversations="conversations" :active="activeId" @select="open" @search="searchOpen = true" />
      </nav>
    </aside>

    <div class="flex min-w-0 flex-1 flex-col pb-16">
      <header class="flex h-14 shrink-0 items-center gap-2 border-b px-3 sm:px-4">
        <ElfSheet v-model:open="menuOpen">
          <ElfSheetTrigger as-child>
            <ElfButton variant="ghost" size="icon" class="md:hidden" aria-label="Open conversations">
              <Menu aria-hidden="true" />
            </ElfButton>
          </ElfSheetTrigger>
          <ElfSheetContent side="left" class="p-0">
            <ElfSheetHeader class="border-b">
              <ElfSheetTitle>Elfchat</ElfSheetTitle>
              <ElfSheetDescription>Channels and direct messages.</ElfSheetDescription>
            </ElfSheetHeader>
            <nav aria-label="Conversations, mobile">
              <Sidebar :conversations="conversations" :active="activeId" @select="open" @search="searchOpen = true; menuOpen = false" />
            </nav>
          </ElfSheetContent>
        </ElfSheet>
        <div class="flex min-w-0 flex-1 items-center gap-2">
          <Presence v-if="peer" :name="peer.name" :presence="peer.presence" size="sm" />
          <Hash v-else class="size-5 shrink-0 text-muted-foreground" aria-hidden="true" />
          <h1 class="truncate text-base font-semibold">
            {{ active.name }}
          </h1>
          <span class="hidden truncate text-sm text-muted-foreground lg:inline">{{ active.topic }}</span>
        </div>
        <ElfButton variant="ghost" size="icon" class="xl:hidden" aria-label="Show members" @click="membersOpen = true">
          <Users aria-hidden="true" />
        </ElfButton>
      </header>

      <div class="flex min-h-0 flex-1">
        <main class="flex min-w-0 flex-1 flex-col">
          <div ref="log" role="log" aria-label="Messages" tabindex="0" class="flex-1 overflow-y-auto px-2 py-3 outline-none focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:ring-inset sm:px-4">
            <template v-for="(msg, i) in thread" :key="msg.id">
              <div v-if="thread[i - 1]?.day !== msg.day" class="my-3 flex items-center gap-3 text-xs font-medium text-muted-foreground">
                <ElfSeparator class="flex-1" />
                <span>{{ msg.day }}</span>
                <ElfSeparator class="flex-1" />
              </div>
              <MessageItem
                :message="msg"
                :parent="parentOf(msg)"
                :grouped="thread[i - 1]?.author === msg.author && thread[i - 1]?.day === msg.day"
                @react="react(msg, $event)"
                @reply="startReply(msg)"
              />
            </template>
            <p v-if="typing" class="flex items-center gap-2 px-2 py-2 text-xs text-muted-foreground" role="status">
              <span class="flex gap-0.5" aria-hidden="true">
                <span v-for="n in 3" :key="n" class="size-1.5 animate-bounce rounded-full bg-muted-foreground motion-reduce:animate-none" :style="{ animationDelay: `${n * 120}ms` }" />
              </span>
              {{ typing }} is typing
            </p>
          </div>

          <form ref="composer" class="shrink-0 border-t p-3" @submit.prevent="send">
            <div v-if="replyTo" class="mb-2 flex items-center gap-2 rounded-md bg-muted px-3 py-1.5 text-xs">
              <span class="min-w-0 flex-1 truncate">Replying to <strong>{{ memberOf(replyTo.author).name }}</strong>: {{ replyTo.text }}</span>
              <ElfButton type="button" variant="ghost" size="icon" class="size-6" aria-label="Cancel reply" @click="replyTo = null">
                <X aria-hidden="true" />
              </ElfButton>
            </div>
            <div v-if="attachment" class="mb-2 flex w-fit max-w-full items-center gap-2 rounded-md border px-3 py-1.5 text-xs">
              <Paperclip class="size-3.5" aria-hidden="true" />
              <span class="truncate">{{ attachment.name }} ({{ attachment.size }})</span>
              <ElfButton type="button" variant="ghost" size="icon" class="size-6" aria-label="Remove attachment" @click="attachment = null">
                <X aria-hidden="true" />
              </ElfButton>
            </div>
            <div class="flex items-end gap-2">
              <ElfButton type="button" variant="outline" size="icon" aria-label="Attach a file" @click="attach">
                <Paperclip aria-hidden="true" />
              </ElfButton>
              <ElfTextarea v-model="draft" :rows="1" auto-resize :placeholder="`Message ${peer ? peer.name : `#${active.name}`}`" :aria-label="`Message ${active.name}`" class="max-h-32 min-h-9 flex-1" @keydown="onKeydown" />
              <ElfPopover v-model:open="emojiOpen">
                <ElfPopoverTrigger as-child>
                  <ElfButton type="button" variant="outline" size="icon" aria-label="Insert emoji">
                    <Smile aria-hidden="true" />
                  </ElfButton>
                </ElfPopoverTrigger>
                <ElfPopoverContent class="w-64" align="end">
                  <ul class="grid grid-cols-6 gap-1" role="list">
                    <li v-for="e in emojis" :key="e">
                      <ElfButton type="button" variant="ghost" size="icon" :aria-label="`Insert ${e}`" @click="addEmoji(e)">
                        <span aria-hidden="true">{{ e }}</span>
                      </ElfButton>
                    </li>
                  </ul>
                </ElfPopoverContent>
              </ElfPopover>
              <ElfButton type="submit" size="icon" aria-label="Send message" :disabled="!draft.trim() && !attachment">
                <SendHorizontal aria-hidden="true" />
              </ElfButton>
            </div>
            <p class="mt-1.5 hidden text-xs text-muted-foreground sm:block">
              <ElfKbd>Enter</ElfKbd> to send, <ElfKbd>Shift</ElfKbd> + <ElfKbd>Enter</ElfKbd> for a new line.
            </p>
          </form>
        </main>

        <aside aria-label="Members" class="hidden w-64 shrink-0 overflow-y-auto border-l xl:block">
          <MembersPanel />
        </aside>
      </div>
    </div>

    <ElfSheet v-model:open="membersOpen">
      <ElfSheetContent side="right">
        <ElfSheetHeader>
          <ElfSheetTitle>Members</ElfSheetTitle>
          <ElfSheetDescription>People in this workspace and who is online.</ElfSheetDescription>
        </ElfSheetHeader>
        <MembersPanel />
      </ElfSheetContent>
    </ElfSheet>

    <ElfCommandDialog v-model:open="searchOpen" title="Search" description="Jump to a conversation or find a message.">
      <ElfCommandInput placeholder="Search channels, people and messages" />
      <ElfCommandList>
        <ElfCommandEmpty />
        <ElfCommandGroup heading="Conversations">
          <ElfCommandItem v-for="c in conversations" :key="c.id" :value="c.name" @select="jump(c.id)">
            <Hash v-if="c.kind === 'channel'" aria-hidden="true" />
            <Users v-else aria-hidden="true" />
            {{ c.name }}
          </ElfCommandItem>
        </ElfCommandGroup>
        <ElfCommandSeparator />
        <ElfCommandGroup heading="Messages">
          <ElfCommandItem v-for="s in searchable" :key="s.message.id" :value="`${memberOf(s.message.author).name} ${s.message.text}`" @select="jump(s.convo)">
            <span class="truncate">{{ memberOf(s.message.author).name }}: {{ s.message.text }}</span>
          </ElfCommandItem>
        </ElfCommandGroup>
      </ElfCommandList>
    </ElfCommandDialog>
  </div>
</template>
