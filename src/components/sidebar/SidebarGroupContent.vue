<script setup lang="ts">
import type { SidebarGroupContentProps } from './index'
import { cn } from '../../lib/utils'

const props = defineProps<SidebarGroupContentProps>()
</script>

<template>
  <div
    data-slot="sidebar-group-content"
    :class="cn('w-full text-sm', props.class)"
  >
    <slot />
  </div>
</template>
