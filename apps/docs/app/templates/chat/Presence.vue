<script setup lang="ts">
import type { Presence } from './data'

const props = defineProps<{ name: string, presence: Presence, size?: 'sm' | 'default' | 'lg' }>()

const dot: Record<Presence, string> = {
  online: 'bg-success',
  away: 'bg-warning',
  offline: 'bg-muted-foreground',
}
</script>

<template>
  <span class="relative inline-flex shrink-0">
    <ElfAvatar :size="props.size ?? 'default'" :label="props.name">
      <ElfAvatarFallback :name="props.name" />
    </ElfAvatar>
    <span class="absolute -right-0.5 -bottom-0.5 size-3 rounded-full border-2 border-background" :class="dot[props.presence]">
      <span class="sr-only">{{ props.presence }}</span>
    </span>
  </span>
</template>
