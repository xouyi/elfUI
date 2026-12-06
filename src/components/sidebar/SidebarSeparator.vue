<script setup lang="ts">
import type { SidebarSeparatorProps } from './index'
import { cn } from '../../lib/utils'
import { Separator } from '../separator'

const props = defineProps<SidebarSeparatorProps>()
</script>

<template>
  <Separator
    data-slot="sidebar-separator"
    :class="cn('mx-2 w-auto', props.class)"
  />
</template>
