<script setup lang="ts">
import type { Mail } from './data'
import { Archive, MailOpen, Search, Star, Trash2 } from '@lucide/vue'
import { formatShort, labelVariant } from './data'

const props = defineProps<{ mails: Mail[], activeId: string | null, title: string }>()
const emit = defineEmits<{
  open: [id: string]
  star: [id: string]
  bulk: [action: 'read' | 'archive' | 'trash', ids: string[]]
}>()

const search = defineModel<string>('search', { required: true })
const filter = defineModel<string>('filter', { required: true })
const selected = ref<string[]>([])

watch(() => props.mails.map(m => m.id).join(), () => {
  const ids = new Set(props.mails.map(m => m.id))
  selected.value = selected.value.filter(id => ids.has(id))
})

const all = computed<boolean | 'indeterminate'>({
  get: () => (selected.value.length === 0 ? false : selected.value.length === props.mails.length ? true : 'indeterminate'),
  set: (value) => {
    selected.value = value === true ? props.mails.map(m => m.id) : []
  },
})

function toggle(id: string, on: boolean) {
  selected.value = on ? [...selected.value, id] : selected.value.filter(s => s !== id)
}

function bulk(action: 'read' | 'archive' | 'trash') {
  emit('bulk', action, [...selected.value])
  selected.value = []
}
</script>

<template>
  <section aria-labelledby="mail-list-title" class="flex h-full min-h-0 flex-col">
    <div class="grid gap-3 border-b p-3">
      <div class="flex items-center justify-between gap-2">
        <h2 id="mail-list-title" class="text-lg font-semibold">
          {{ title }}
        </h2>
        <ElfToggleGroup v-model="filter" type="single" variant="outline" size="sm" aria-label="Filter messages">
          <ElfToggleGroupItem value="all">
            All
          </ElfToggleGroupItem>
          <ElfToggleGroupItem value="unread">
            Unread
          </ElfToggleGroupItem>
        </ElfToggleGroup>
      </div>
      <ElfInputGroup>
        <ElfInputGroupAddon>
          <Search aria-hidden="true" />
        </ElfInputGroupAddon>
        <ElfInput v-model="search" type="search" placeholder="Search mail" aria-label="Search mail" />
      </ElfInputGroup>
      <div class="flex min-h-8 items-center gap-2">
        <ElfCheckbox v-model="all" aria-label="Select all messages" :disabled="!mails.length" />
        <template v-if="selected.length">
          <span class="text-sm text-muted-foreground" aria-live="polite">{{ selected.length }} selected</span>
          <div class="ml-auto flex gap-1">
            <ElfButton variant="ghost" size="sm" @click="bulk('read')">
              <MailOpen aria-hidden="true" /> <span class="max-sm:sr-only">Mark read</span>
            </ElfButton>
            <ElfButton variant="ghost" size="sm" @click="bulk('archive')">
              <Archive aria-hidden="true" /> <span class="max-sm:sr-only">Archive</span>
            </ElfButton>
            <ElfButton variant="ghost" size="sm" @click="bulk('trash')">
              <Trash2 aria-hidden="true" /> <span class="max-sm:sr-only">Delete</span>
            </ElfButton>
          </div>
        </template>
        <span v-else class="text-sm text-muted-foreground">{{ mails.length }} {{ mails.length === 1 ? 'message' : 'messages' }}</span>
      </div>
    </div>

    <ElfScrollArea label="Messages" class="min-h-0 flex-1">
      <ul v-if="mails.length" role="list" class="divide-y">
        <li
          v-for="m in mails"
          :key="m.id"
          class="group relative flex gap-3 px-3 py-3 transition-colors hover:bg-accent/50"
          :class="activeId === m.id && 'bg-accent'"
        >
          <ElfCheckbox
            class="mt-1"
            :model-value="selected.includes(m.id)"
            :aria-label="`Select message from ${m.from}`"
            @update:model-value="toggle(m.id, $event === true)"
          />
          <button type="button" class="grid min-w-0 flex-1 gap-1 text-left outline-none after:absolute after:inset-0 focus-visible:after:ring-3 focus-visible:after:ring-ring/50 focus-visible:after:ring-inset" :aria-current="activeId === m.id ? 'true' : undefined" @click="emit('open', m.id)">
            <span class="flex items-baseline justify-between gap-2">
              <span class="truncate text-sm" :class="m.read ? 'text-muted-foreground' : 'font-semibold'">
                <span v-if="!m.read" class="mr-1.5 inline-block size-2 rounded-(--elf-radius-pill) bg-primary align-middle" aria-hidden="true" />
                <span v-if="!m.read" class="sr-only">Unread, </span>{{ m.from }}
              </span>
              <span class="shrink-0 text-xs text-muted-foreground">{{ formatShort(m.date) }}</span>
            </span>
            <span class="truncate text-sm" :class="m.read ? '' : 'font-medium'">{{ m.subject }}</span>
            <span class="line-clamp-2 text-xs text-muted-foreground">{{ m.preview }}</span>
            <span v-if="m.labels.length" class="flex flex-wrap gap-1 pt-1">
              <ElfBadge v-for="l in m.labels" :key="l" :variant="labelVariant[l]" class="font-normal">{{ l }}</ElfBadge>
            </span>
          </button>
          <ElfButton variant="ghost" size="icon" class="relative z-10 size-8 shrink-0" :aria-label="m.starred ? `Remove star from ${m.subject}` : `Star ${m.subject}`" :aria-pressed="m.starred" @click="emit('star', m.id)">
            <Star class="size-4" :class="m.starred && 'fill-warning text-warning-text'" aria-hidden="true" />
          </ElfButton>
        </li>
      </ul>
      <ElfEmpty v-else class="border-0 py-16">
        <ElfEmptyHeader>
          <ElfEmptyTitle>{{ search || filter === 'unread' ? 'No messages match' : `${title} is empty` }}</ElfEmptyTitle>
          <ElfEmptyDescription>
            {{ search ? `Nothing in ${title} contains "${search}".` : filter === 'unread' ? `You have read everything in ${title}.` : 'Messages you move here show up in this list.' }}
          </ElfEmptyDescription>
        </ElfEmptyHeader>
        <ElfEmptyContent v-if="search || filter === 'unread'">
          <ElfButton variant="outline" size="sm" @click="search = ''; filter = 'all'">
            Show all messages
          </ElfButton>
        </ElfEmptyContent>
      </ElfEmpty>
    </ElfScrollArea>
  </section>
</template>
