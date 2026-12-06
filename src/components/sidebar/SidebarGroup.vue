<script setup lang="ts">
import type { SidebarGroupProps } from './index'
import { cn } from '../../lib/utils'

const props = defineProps<SidebarGroupProps>()
</script>

<template>
  <div
    data-slot="sidebar-group"
    :class="cn('relative flex w-full min-w-0 flex-col p-2', props.class)"
  >
    <slot />
  </div>
</template>
