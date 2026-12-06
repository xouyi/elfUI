<script setup lang="ts">
import type { SidebarHeaderProps } from './index'
import { cn } from '../../lib/utils'

const props = defineProps<SidebarHeaderProps>()
</script>

<template>
  <div
    data-slot="sidebar-header"
    :class="cn('flex shrink-0 flex-col gap-2 p-2', props.class)"
  >
    <slot />
  </div>
</template>
