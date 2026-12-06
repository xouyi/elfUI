<script setup lang="ts">
import type { DialogHeaderProps } from './index'
import { cn } from '../../lib/utils'

const props = defineProps<DialogHeaderProps>()
</script>

<template>
  <div
    data-slot="dialog-header"
    :class="cn('flex flex-col gap-2 text-center sm:text-left', props.class)"
  >
    <slot />
  </div>
</template>
