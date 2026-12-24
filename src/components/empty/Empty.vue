<script setup lang="ts">
import type { EmptyProps } from './index'
import { cn } from '../../lib/utils'

const props = defineProps<EmptyProps>()
</script>

<template>
  <div
    data-slot="empty"
    data-elf-corner="md"
    :class="cn('flex min-w-0 flex-1 flex-col items-center justify-center gap-6 rounded-lg border border-dashed p-6 text-center text-balance md:p-12', props.class)"
  >
    <slot />
  </div>
</template>
