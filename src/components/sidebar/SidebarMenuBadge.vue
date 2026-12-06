<script setup lang="ts">
import type { SidebarMenuBadgeProps } from './index'
import { cn } from '../../lib/utils'

const props = defineProps<SidebarMenuBadgeProps>()
</script>

<template>
  <div
    data-slot="sidebar-menu-badge"
    :class="cn('pointer-events-none absolute top-1/2 right-1 flex h-5 min-w-5 -translate-y-1/2 items-center justify-center rounded-md bg-primary px-1 text-xs font-medium text-primary-foreground tabular-nums select-none group-data-[collapsible=icon]:hidden', props.class)"
  >
    <slot />
  </div>
</template>
