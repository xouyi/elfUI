<script setup lang="ts">
import { Play } from '@lucide/vue'
import { formatCount, formatTime } from './data'
import type { Video } from './data'

defineProps<{ video: Video, compact?: boolean }>()
defineEmits<{ select: [id: string] }>()
</script>

<template>
  <button
    type="button"
    class="group grid w-full gap-3 rounded-lg text-left outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
    :class="compact ? 'grid-cols-[10rem_minmax(0,1fr)] items-start' : ''"
    @click="$emit('select', video.id)"
  >
    <span class="relative block aspect-video overflow-hidden rounded-lg border" :class="video.gradient">
      <span class="absolute inset-0 grid place-items-center">
        <Play class="size-8 text-foreground/70 transition-transform group-hover:scale-110 motion-reduce:transition-none" aria-hidden="true" />
      </span>
      <span class="absolute right-1.5 bottom-1.5 rounded-sm bg-background px-1.5 py-0.5 text-xs font-medium text-foreground tabular-nums">
        {{ formatTime(video.duration) }}
      </span>
    </span>
    <span class="flex min-w-0 gap-3">
      <ElfAvatar v-if="!compact" class="mt-0.5" :label="video.channel">
        <ElfAvatarFallback :name="video.channel" />
      </ElfAvatar>
      <span class="grid min-w-0 gap-0.5">
        <span class="line-clamp-2 text-sm leading-snug font-semibold">{{ video.title }}</span>
        <span class="truncate text-xs text-muted-foreground">{{ video.channel }}</span>
        <span class="text-xs text-muted-foreground">{{ formatCount(video.views) }} views · {{ video.published }}</span>
      </span>
    </span>
  </button>
</template>
