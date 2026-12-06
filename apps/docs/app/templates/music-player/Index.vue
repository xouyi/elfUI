<script setup lang="ts">
import { Heart, Menu, Pause, Play, Shuffle } from '@lucide/vue'
import { formatTime, playlists, totalLength, tracks } from './data'
import type { Track } from './data'
import Library from './Library.vue'
import NowPlaying from './NowPlaying.vue'

const byId = new Map(tracks.map(x => [x.id, x]))

const playlistId = ref('daily')
const contextId = ref('daily')
const currentId = ref('t1')
const playing = ref(false)
const position = ref([0])
const volume = ref([65])
const muted = ref(false)
const shuffle = ref(false)
const repeat = ref<'off' | 'all' | 'one'>('off')
const liked = ref<string[]>(['t6', 't8', 't9', 't12'])
const queueOpen = ref(false)
const lyricsOpen = ref(false)
const menuOpen = ref(false)

function idsOf(id: string): string[] {
  if (id === 'liked') return liked.value
  return playlists.find(p => p.id === id)?.trackIds ?? []
}
function listOf(id: string): Track[] {
  return idsOf(id).map(t => byId.get(t)).filter((x): x is Track => !!x)
}

const playlist = computed(() => playlists.find(p => p.id === playlistId.value) ?? playlists[0]!)
const rows = computed(() => listOf(playlistId.value))
const current = computed(() => byId.get(currentId.value) ?? tracks[0]!)

function build(ids: string[], first: string, mix: boolean): string[] {
  if (!mix) return [...ids]
  const rest = ids.filter(x => x !== first)
  for (let i = rest.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[rest[i], rest[j]] = [rest[j]!, rest[i]!]
  }
  return ids.includes(first) ? [first, ...rest] : rest
}

const order = ref<string[]>(build(idsOf('daily'), 't1', false))
watch(shuffle, value => order.value = build(idsOf(contextId.value), currentId.value, value))

function play(id: string, context = playlistId.value) {
  if (context !== contextId.value || !order.value.includes(id)) {
    contextId.value = context
    order.value = build(idsOf(context), id, shuffle.value)
  }
  currentId.value = id
  position.value = [0]
  playing.value = true
}

function rowPlay(id: string) {
  if (id === currentId.value) playing.value = !playing.value
  else play(id)
}

function playAll(mix: boolean) {
  shuffle.value = mix
  const ids = idsOf(playlistId.value)
  contextId.value = playlistId.value
  const first = mix ? ids[Math.floor(Math.random() * ids.length)]! : ids[0]!
  order.value = build(ids, first, mix)
  play(first)
}

function next(auto = false) {
  const idx = order.value.indexOf(currentId.value)
  if (auto && repeat.value === 'one') {
    position.value = [0]
    return
  }
  const nextId = order.value[idx + 1]
  if (nextId) {
    play(nextId)
  }
  else if (repeat.value === 'all' && order.value[0]) {
    play(order.value[0])
  }
  else {
    playing.value = false
    position.value = [0]
  }
}

function prev() {
  const idx = order.value.indexOf(currentId.value)
  if ((position.value[0] ?? 0) > 3 || idx <= 0) position.value = [0]
  else play(order.value[idx - 1]!)
}

function toggleLike(id: string) {
  const title = byId.get(id)?.title ?? 'Song'
  if (liked.value.includes(id)) {
    liked.value = liked.value.filter(x => x !== id)
    toast(`Removed ${title} from Liked Songs`)
  }
  else {
    liked.value = [...liked.value, id]
    toast.success(`Added ${title} to Liked Songs`)
  }
}

function openPlaylist(id: string) {
  playlistId.value = id
  menuOpen.value = false
}

let timer: ReturnType<typeof setInterval> | undefined
onMounted(() => {
  timer = setInterval(() => {
    if (!playing.value) return
    const nextPos = (position.value[0] ?? 0) + 1
    if (nextPos >= current.value.duration) next(true)
    else position.value = [nextPos]
  }, 1000)
})
onBeforeUnmount(() => clearInterval(timer))

const queue = computed(() => {
  const idx = order.value.indexOf(currentId.value)
  return order.value.slice(idx + 1).map(x => byId.get(x)).filter((x): x is Track => !!x)
})
const activeLine = computed(() => Math.min(current.value.lyrics.length - 1, Math.floor(((position.value[0] ?? 0) / current.value.duration) * current.value.lyrics.length)))
</script>

<template>
  <div class="flex h-dvh flex-col bg-background text-foreground">
    <div class="flex min-h-0 flex-1">
      <aside class="hidden w-72 shrink-0 overflow-y-auto border-r md:block">
        <div class="px-6 pt-5 text-lg font-bold tracking-tight">
          Elfwave
        </div>
        <nav aria-label="Library">
          <Library :active="playlistId" @select="openPlaylist" />
        </nav>
      </aside>

      <main class="min-w-0 flex-1 overflow-y-auto">
        <div class="flex items-center gap-2 border-b px-3 py-2 md:hidden">
          <ElfSheet v-model:open="menuOpen">
            <ElfSheetTrigger as-child>
              <ElfButton variant="ghost" size="icon" aria-label="Open library">
                <Menu aria-hidden="true" />
              </ElfButton>
            </ElfSheetTrigger>
            <ElfSheetContent side="left" class="p-0">
              <ElfSheetHeader class="border-b">
                <ElfSheetTitle>Elfwave</ElfSheetTitle>
                <ElfSheetDescription>Pick a playlist to open.</ElfSheetDescription>
              </ElfSheetHeader>
              <nav aria-label="Library, mobile">
                <Library :active="playlistId" @select="openPlaylist" />
              </nav>
            </ElfSheetContent>
          </ElfSheet>
          <span class="font-bold tracking-tight">Elfwave</span>
        </div>

        <header class="flex flex-col gap-5 border-b bg-linear-to-b from-primary/15 to-transparent p-4 sm:flex-row sm:items-end sm:p-8">
          <div class="aspect-square w-36 shrink-0 rounded-lg border shadow-lg sm:w-44" :class="playlist.gradient" aria-hidden="true" />
          <div class="grid gap-2">
            <p class="text-xs font-semibold tracking-wide text-muted-foreground uppercase">
              Playlist
            </p>
            <h1 class="text-3xl font-bold tracking-tight sm:text-5xl">
              {{ playlist.name }}
            </h1>
            <p class="max-w-xl text-sm text-muted-foreground">
              {{ playlist.description }}
            </p>
            <p class="text-sm text-muted-foreground">
              {{ rows.length }} songs · {{ totalLength(rows) }}
            </p>
            <div class="mt-2 flex gap-2">
              <ElfButton :disabled="!rows.length" @click="playAll(false)">
                <Play aria-hidden="true" /> Play
              </ElfButton>
              <ElfButton variant="outline" :disabled="!rows.length" @click="playAll(true)">
                <Shuffle aria-hidden="true" /> Shuffle
              </ElfButton>
            </div>
          </div>
        </header>

        <div class="p-2 sm:p-6">
          <ElfTable :caption="`${playlist.name} tracks`" class="min-w-80">
            <ElfTableHeader>
              <ElfTableRow>
                <ElfTableHead class="w-12">
                  <span class="sr-only">Play</span>
                </ElfTableHead>
                <ElfTableHead>Title</ElfTableHead>
                <ElfTableHead class="hidden md:table-cell">
                  Album
                </ElfTableHead>
                <ElfTableHead class="w-12">
                  <span class="sr-only">Like</span>
                </ElfTableHead>
                <ElfTableHead class="w-16 text-right">
                  Time
                </ElfTableHead>
              </ElfTableRow>
            </ElfTableHeader>
            <ElfTableBody>
              <ElfTableRow v-for="(row, i) in rows" :key="row.id" :class="row.id === currentId && 'bg-muted/50'" @dblclick="play(row.id)">
                <ElfTableCell>
                  <ElfButton variant="ghost" size="icon" @click="rowPlay(row.id)">
                    <Pause v-if="row.id === currentId && playing" aria-hidden="true" />
                    <Play v-else-if="row.id === currentId" aria-hidden="true" />
                    <span v-else class="text-muted-foreground tabular-nums" aria-hidden="true">{{ i + 1 }}</span>
                    <span class="sr-only">{{ row.id === currentId && playing ? 'Pause' : 'Play' }} {{ row.title }}</span>
                  </ElfButton>
                </ElfTableCell>
                <ElfTableCell>
                  <div class="flex items-center gap-3">
                    <span class="size-10 shrink-0 rounded-md border" :class="row.gradient" aria-hidden="true" />
                    <div class="min-w-0">
                      <p class="truncate font-medium" :class="row.id === currentId && 'text-primary'">
                        {{ row.title }}
                      </p>
                      <p class="truncate text-xs text-muted-foreground">
                        {{ row.artist }}
                      </p>
                    </div>
                  </div>
                </ElfTableCell>
                <ElfTableCell class="hidden text-muted-foreground md:table-cell">
                  {{ row.album }}
                </ElfTableCell>
                <ElfTableCell>
                  <ElfToggle :model-value="liked.includes(row.id)" size="sm" :aria-label="`Like ${row.title}`" @update:model-value="toggleLike(row.id)">
                    <Heart :class="liked.includes(row.id) && 'fill-current'" aria-hidden="true" />
                  </ElfToggle>
                </ElfTableCell>
                <ElfTableCell class="text-right text-muted-foreground tabular-nums">
                  {{ formatTime(row.duration) }}
                </ElfTableCell>
              </ElfTableRow>
            </ElfTableBody>
          </ElfTable>
          <ElfEmpty v-if="!rows.length" class="mt-6">
            <ElfEmptyHeader>
              <ElfEmptyMedia variant="icon">
                <Heart aria-hidden="true" />
              </ElfEmptyMedia>
              <ElfEmptyTitle>No liked songs</ElfEmptyTitle>
              <ElfEmptyDescription>Tap the heart on a song to keep it here.</ElfEmptyDescription>
            </ElfEmptyHeader>
          </ElfEmpty>
        </div>
      </main>
    </div>

    <NowPlaying
      v-model:playing="playing"
      v-model:position="position"
      v-model:volume="volume"
      v-model:muted="muted"
      v-model:shuffle="shuffle"
      v-model:repeat="repeat"
      :track="current"
      :liked="liked.includes(current.id)"
      @prev="prev"
      @next="next()"
      @toggle-like="toggleLike(current.id)"
      @queue="queueOpen = true"
      @lyrics="lyricsOpen = true"
    />
    <!-- Keeps the player clear of the floating docs toolbar. -->
    <div class="h-16 shrink-0 bg-card" aria-hidden="true" />

    <ElfSheet v-model:open="queueOpen">
      <ElfSheetContent side="right">
        <ElfSheetHeader>
          <ElfSheetTitle>Queue</ElfSheetTitle>
          <ElfSheetDescription>Playing from {{ playlists.find(p => p.id === contextId)?.name }}{{ shuffle ? ', shuffled' : '' }}.</ElfSheetDescription>
        </ElfSheetHeader>
        <div class="grid gap-4 overflow-y-auto px-4 pb-4">
          <section aria-labelledby="queue-now" class="grid gap-2">
            <h3 id="queue-now" class="text-xs font-semibold tracking-wide text-muted-foreground uppercase">
              Now playing
            </h3>
            <div class="flex items-center gap-3">
              <span class="size-10 shrink-0 rounded-md border" :class="current.gradient" aria-hidden="true" />
              <div class="min-w-0">
                <p class="truncate text-sm font-medium text-primary">
                  {{ current.title }}
                </p>
                <p class="truncate text-xs text-muted-foreground">
                  {{ current.artist }}
                </p>
              </div>
            </div>
          </section>
          <section aria-labelledby="queue-next" class="grid gap-2">
            <h3 id="queue-next" class="text-xs font-semibold tracking-wide text-muted-foreground uppercase">
              Next up
            </h3>
            <p v-if="!queue.length" class="text-sm text-muted-foreground">
              The queue is empty.
            </p>
            <ul class="grid gap-1" role="list">
              <li v-for="q in queue" :key="q.id">
                <ElfButton variant="ghost" class="h-auto w-full justify-start gap-3 py-2" @click="play(q.id, contextId)">
                  <span class="size-10 shrink-0 rounded-md border" :class="q.gradient" aria-hidden="true" />
                  <span class="grid min-w-0 flex-1 text-left">
                    <span class="truncate">{{ q.title }}</span>
                    <span class="truncate text-xs font-normal text-muted-foreground">{{ q.artist }}</span>
                  </span>
                  <span class="text-xs font-normal text-muted-foreground tabular-nums">{{ formatTime(q.duration) }}</span>
                </ElfButton>
              </li>
            </ul>
          </section>
        </div>
      </ElfSheetContent>
    </ElfSheet>

    <ElfDialog v-model:open="lyricsOpen">
      <ElfDialogContent glass>
        <ElfDialogHeader>
          <ElfDialogTitle>{{ current.title }}</ElfDialogTitle>
          <ElfDialogDescription>{{ current.artist }} · {{ current.album }}</ElfDialogDescription>
        </ElfDialogHeader>
        <ol class="grid max-h-[50dvh] gap-2 overflow-y-auto text-lg font-medium outline-none focus-visible:ring-3 focus-visible:ring-ring/50" role="list" tabindex="0" aria-label="Lyrics">
          <li v-for="(line, i) in current.lyrics" :key="i" :class="i === activeLine ? 'text-foreground' : 'text-muted-foreground'" :aria-current="i === activeLine ? 'true' : undefined">
            {{ line }}
          </li>
        </ol>
      </ElfDialogContent>
    </ElfDialog>
  </div>
</template>
