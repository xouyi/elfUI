<script setup lang="ts">
import type { SidebarContentProps } from './index'
import { cn } from '../../lib/utils'
import { ScrollArea } from '../scroll-area'

const props = defineProps<SidebarContentProps>()
</script>

<template>
  <ScrollArea
    data-slot="sidebar-content"
    :class="cn('min-h-0 flex-1 group-data-[collapsible=icon]:overflow-hidden', props.class)"
    viewport-class="[&>div]:block!"
  >
    <slot />
  </ScrollArea>
</template>
