<script setup lang="ts">
import type { Folder, MailLabel } from './data'
import { Archive, FileText, Inbox, PenSquare, Send, Star, Trash2 } from '@lucide/vue'
import { folderMeta, labelDot, labels } from './data'

defineProps<{ counts: Record<Folder, number> }>()
const emit = defineEmits<{ compose: [] }>()
const folder = defineModel<Folder>('folder', { required: true })
const label = defineModel<MailLabel | null>('label', { required: true })
const icons = { inbox: Inbox, starred: Star, sent: Send, drafts: FileText, archive: Archive, trash: Trash2 }

function pickFolder(id: Folder) {
  folder.value = id
  label.value = null
}
function pickLabel(l: MailLabel) {
  label.value = label.value === l ? null : l
}
</script>

<template>
  <nav aria-label="Mail folders" class="flex shrink-0 flex-col gap-4 border-b bg-card p-3 lg:w-60 lg:border-r lg:border-b-0 lg:p-4">
    <div class="flex items-center justify-between gap-2">
      <p class="flex items-center gap-2 px-1 font-semibold">
        <span class="flex size-7 items-center justify-center rounded-md bg-primary text-primary-foreground">
          <Inbox class="size-4" aria-hidden="true" />
        </span>
        Elfpost
      </p>
      <ElfButton size="sm" @click="emit('compose')">
        <PenSquare aria-hidden="true" /> Compose
      </ElfButton>
    </div>

    <ul class="relative flex gap-1 overflow-x-auto lg:flex-col lg:overflow-visible" role="list">
      <li v-for="f in folderMeta" :key="f.id" class="shrink-0">
        <button
          type="button"
          :aria-current="folder === f.id && !label ? 'page' : undefined"
          class="flex w-full items-center gap-2 rounded-md px-2.5 py-2 text-sm whitespace-nowrap transition-colors outline-none hover:bg-accent hover:text-accent-foreground focus-visible:ring-3 focus-visible:ring-ring/50 aria-[current=page]:bg-accent aria-[current=page]:font-medium aria-[current=page]:text-accent-foreground"
          @click="pickFolder(f.id)"
        >
          <component :is="icons[f.id]" class="size-4" aria-hidden="true" />
          {{ f.label }}
          <span v-if="counts[f.id]" class="ml-auto pl-2 text-xs text-muted-foreground tabular-nums">
            {{ counts[f.id] }}<span class="sr-only"> {{ f.id === 'inbox' ? 'unread' : 'messages' }}</span>
          </span>
        </button>
      </li>
    </ul>

    <div class="hidden lg:block">
      <ElfSeparator class="mb-3" />
      <p id="mail-labels" class="px-2.5 pb-1 text-xs font-medium text-muted-foreground">
        Labels
      </p>
      <ul class="flex flex-col gap-1" role="list" aria-labelledby="mail-labels">
        <li v-for="l in labels" :key="l">
          <button
            type="button"
            :aria-pressed="label === l"
            class="flex w-full items-center gap-2 rounded-md px-2.5 py-2 text-sm transition-colors outline-none hover:bg-accent hover:text-accent-foreground focus-visible:ring-3 focus-visible:ring-ring/50 aria-pressed:bg-accent aria-pressed:font-medium"
            @click="pickLabel(l)"
          >
            <span class="size-2.5 rounded-(--elf-radius-pill)" :class="labelDot[l]" aria-hidden="true" />
            {{ l }}
          </button>
        </li>
      </ul>
    </div>
  </nav>
</template>
