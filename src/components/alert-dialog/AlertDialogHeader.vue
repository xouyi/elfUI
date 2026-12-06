<script setup lang="ts">
import type { AlertDialogHeaderProps } from './index'
import { cn } from '../../lib/utils'

const props = defineProps<AlertDialogHeaderProps>()
</script>

<template>
  <div
    data-slot="alert-dialog-header"
    :class="cn('flex flex-col gap-2 text-center sm:text-left', props.class)"
  >
    <slot />
  </div>
</template>
