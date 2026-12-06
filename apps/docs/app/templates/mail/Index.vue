<script setup lang="ts">
import type { Folder, Mail, MailLabel } from './data'
import ComposeSheet from './ComposeSheet.vue'
import { folderMeta, initialMails } from './data'
import MailDetail from './MailDetail.vue'
import MailList from './MailList.vue'
import MailSidebar from './MailSidebar.vue'

const mails = ref<Mail[]>(initialMails.map(m => ({ ...m, labels: [...m.labels] })))
const folder = ref<Folder>('inbox')
const label = ref<MailLabel | null>(null)
const search = ref('')
const filter = ref('all')
const activeId = ref<string | null>('m1')
const composeOpen = ref(false)

// The splitter needs room; below `lg` the list and the message take turns.
const desktop = ref(true)
onMounted(() => {
  const query = window.matchMedia('(min-width: 1024px)')
  desktop.value = query.matches
  query.addEventListener('change', (e) => {
    desktop.value = e.matches
  })
})

const inFolder = (m: Mail, f: Folder) => (f === 'starred' ? m.starred && m.folder !== 'trash' : m.folder === f)

const counts = computed(() => {
  const result = {} as Record<Folder, number>
  for (const f of folderMeta) {
    const list = mails.value.filter(m => inFolder(m, f.id))
    result[f.id] = f.id === 'inbox' ? list.filter(m => !m.read).length : f.id === 'drafts' || f.id === 'starred' ? list.length : 0
  }
  return result
})

const visible = computed(() => {
  const q = search.value.trim().toLowerCase()
  return mails.value
    .filter(m => inFolder(m, folder.value))
    .filter(m => !label.value || m.labels.includes(label.value))
    .filter(m => filter.value !== 'unread' || !m.read)
    .filter(m => !q || `${m.from} ${m.subject} ${m.preview}`.toLowerCase().includes(q))
    .sort((a, b) => b.date.localeCompare(a.date))
})

const title = computed(() => label.value ? `${label.value} label` : folderMeta.find(f => f.id === folder.value)!.label)
const active = computed(() => mails.value.find(m => m.id === activeId.value) ?? null)
// On small screens `reading` decides which pane is shown.
const reading = ref(false)

function update(ids: string[], change: Partial<Mail>) {
  mails.value = mails.value.map(m => (ids.includes(m.id) ? { ...m, ...change } : m))
}

function open(id: string) {
  activeId.value = id
  update([id], { read: true })
  reading.value = true
}

function closeIfActive(ids: string[]) {
  if (activeId.value && ids.includes(activeId.value)) {
    activeId.value = null
    reading.value = false
  }
}

function star(id: string) {
  const m = mails.value.find(x => x.id === id)
  if (m) update([id], { starred: !m.starred })
}

function archive(ids: string[]) {
  update(ids, { folder: 'archive' })
  closeIfActive(ids)
  toast.success(ids.length === 1 ? 'Message archived' : `${ids.length} messages archived`)
}

function trash(ids: string[]) {
  update(ids, { folder: 'trash' })
  closeIfActive(ids)
  toast.success(ids.length === 1 ? 'Message moved to Trash' : `${ids.length} messages moved to Trash`)
}

function bulk(action: 'read' | 'archive' | 'trash', ids: string[]) {
  if (action === 'read') {
    update(ids, { read: true })
    toast.success(`${ids.length} marked as read`)
  }
  else if (action === 'archive') {
    archive(ids)
  }
  else {
    trash(ids)
  }
}

function reply(id: string, text: string) {
  const m = mails.value.find(x => x.id === id)
  if (!m) return
  mails.value = [
    { id: `r${Date.now()}`, from: 'Ada Whitfield', address: 'ada@example.com', subject: `Re: ${m.subject.replace(/^Re: /, '')}`, preview: text.slice(0, 120), body: [text], date: '2026-12-06T09:00:00Z', read: true, starred: false, folder: 'sent', labels: [...m.labels] },
    ...mails.value,
  ]
  toast.success('Reply sent', { description: `Your message to ${m.from} was delivered.` })
}

function compose(to: string, subject: string, body: string) {
  mails.value = [
    { id: `c${Date.now()}`, from: 'Ada Whitfield', address: 'ada@example.com', subject, preview: body.slice(0, 120) || '(no text)', body: [body || '(no text)'], date: '2026-12-06T09:00:00Z', read: true, starred: false, folder: 'sent', labels: [] },
    ...mails.value,
  ]
  toast.success('Message sent', { description: `Delivered to ${to}.` })
}

watch([folder, label], () => {
  reading.value = false
})
</script>

<template>
  <div class="flex h-dvh flex-col pb-16 lg:flex-row">
    <MailSidebar v-model:folder="folder" v-model:label="label" :counts="counts" @compose="composeOpen = true" />

    <main class="min-h-0 min-w-0 flex-1">
      <h1 class="sr-only">
        Elfpost mail
      </h1>
      <ElfSplitterGroup v-if="desktop" direction="horizontal" auto-save-id="elf-example-mail" class="h-full">
        <ElfSplitterPanel :default-size="38" :min-size="25" :max-size="60">
          <MailList v-model:search="search" v-model:filter="filter" :mails="visible" :active-id="activeId" :title="title" @open="open" @star="star" @bulk="bulk" />
        </ElfSplitterPanel>
        <ElfSplitterHandle show-handle label="Resize message list" />
        <ElfSplitterPanel :default-size="62" :min-size="35">
          <MailDetail :mail="active" :show-back="false" @star="star" @archive="archive([$event])" @trash="trash([$event])" @reply="reply" />
        </ElfSplitterPanel>
      </ElfSplitterGroup>
      <template v-else>
        <MailDetail v-if="reading && active" :mail="active" show-back @back="reading = false" @star="star" @archive="archive([$event])" @trash="trash([$event])" @reply="reply" />
        <MailList v-else v-model:search="search" v-model:filter="filter" :mails="visible" :active-id="activeId" :title="title" @open="open" @star="star" @bulk="bulk" />
      </template>
    </main>

    <ComposeSheet v-model:open="composeOpen" @send="compose" />
  </div>
</template>
