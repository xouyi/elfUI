<script setup lang="ts">
import type { SheetTriggerProps } from './index'
import { DialogTrigger } from 'reka-ui'

const props = defineProps<SheetTriggerProps>()
</script>

<template>
  <DialogTrigger
    data-slot="sheet-trigger"
    v-bind="props"
  >
    <slot />
  </DialogTrigger>
</template>
