<script setup lang="ts">
import type { AlertDialogFooterProps } from './index'
import { cn } from '../../lib/utils'

const props = defineProps<AlertDialogFooterProps>()
</script>

<template>
  <div
    data-slot="alert-dialog-footer"
    :class="cn('flex flex-col-reverse gap-2 sm:flex-row sm:justify-end', props.class)"
  >
    <slot />
  </div>
</template>
