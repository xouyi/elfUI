<script setup lang="ts">
import type { SidebarMenuProps } from './index'
import { cn } from '../../lib/utils'

const props = defineProps<SidebarMenuProps>()
</script>

<template>
  <ul
    data-slot="sidebar-menu"
    :class="cn('flex w-full min-w-0 flex-col gap-1', props.class)"
  >
    <slot />
  </ul>
</template>
