<script setup lang="ts">
import type { DialogOverlayProps } from './index'
import { reactiveOmit } from '@vueuse/core'
import { DialogOverlay } from 'reka-ui'
import { cn } from '../../lib/utils'
import { dialogOverlayClass } from './index'

const props = defineProps<DialogOverlayProps>()
const delegatedProps = reactiveOmit(props, 'class')
</script>

<template>
  <DialogOverlay
    data-slot="dialog-overlay"
    v-bind="delegatedProps"
    :class="cn(dialogOverlayClass, props.class)"
  >
    <slot />
  </DialogOverlay>
</template>
