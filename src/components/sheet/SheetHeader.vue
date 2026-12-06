<script setup lang="ts">
import type { SheetHeaderProps } from './index'
import { cn } from '../../lib/utils'

const props = defineProps<SheetHeaderProps>()
</script>

<template>
  <div
    data-slot="sheet-header"
    :class="cn('flex flex-col gap-1.5 pr-8 text-left', props.class)"
  >
    <slot />
  </div>
</template>
