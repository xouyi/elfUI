<script setup lang="ts">
import type { SidebarFooterProps } from './index'
import { cn } from '../../lib/utils'

const props = defineProps<SidebarFooterProps>()
</script>

<template>
  <div
    data-slot="sidebar-footer"
    :class="cn('flex shrink-0 flex-col gap-2 p-2', props.class)"
  >
    <slot />
  </div>
</template>
