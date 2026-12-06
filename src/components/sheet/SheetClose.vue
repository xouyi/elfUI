<script setup lang="ts">
import type { SheetCloseProps } from './index'
import { DialogClose } from 'reka-ui'

const props = defineProps<SheetCloseProps>()
</script>

<template>
  <DialogClose
    data-slot="sheet-close"
    v-bind="props"
  >
    <slot />
  </DialogClose>
</template>
