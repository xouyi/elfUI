<script setup lang="ts">
import type { SidebarInsetProps } from './index'
import { cn } from '../../lib/utils'

const props = defineProps<SidebarInsetProps>()
</script>

<template>
  <main
    data-slot="sidebar-inset"
    data-elf-corner="flat"
    :class="cn('relative flex min-w-0 flex-1 flex-col bg-background md:peer-data-[variant=inset]:m-2 md:peer-data-[variant=inset]:rounded-xl md:peer-data-[variant=inset]:border', props.class)"
  >
    <slot />
  </main>
</template>
