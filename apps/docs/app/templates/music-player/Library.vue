<script setup lang="ts">
import { ListMusic } from '@lucide/vue'
import { playlists } from './data'

defineProps<{ active: string }>()
defineEmits<{ select: [id: string] }>()
</script>

<template>
  <div class="grid gap-3 p-3">
    <h2 class="flex items-center gap-2 px-3 text-xs font-semibold tracking-wide text-muted-foreground uppercase">
      <ListMusic class="size-4" aria-hidden="true" /> Your library
    </h2>
    <ul class="grid gap-1" role="list">
      <li v-for="p in playlists" :key="p.id">
        <ElfButton
          variant="ghost"
          class="h-auto w-full justify-start gap-3 py-2"
          :class="active === p.id && 'bg-accent text-accent-foreground'"
          :aria-current="active === p.id ? 'true' : undefined"
          @click="$emit('select', p.id)"
        >
          <span class="size-10 shrink-0 rounded-md border" :class="p.gradient" aria-hidden="true" />
          <span class="grid min-w-0 text-left">
            <span class="truncate">{{ p.name }}</span>
            <span class="text-xs font-normal text-muted-foreground">Playlist · {{ p.trackIds.length }} songs</span>
          </span>
        </ElfButton>
      </li>
    </ul>
  </div>
</template>
