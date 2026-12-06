<script setup lang="ts">
import type { SidebarMenuItemProps } from './index'
import { cn } from '../../lib/utils'

const props = defineProps<SidebarMenuItemProps>()
</script>

<template>
  <li
    data-slot="sidebar-menu-item"
    :class="cn('group/menu-item relative [&:has([data-slot=sidebar-menu-badge])>[data-slot=sidebar-menu-button]]:pr-9', props.class)"
  >
    <slot />
  </li>
</template>
