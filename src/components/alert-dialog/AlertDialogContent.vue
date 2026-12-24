<script setup lang="ts">
import type { AlertDialogContentProps } from './index'
import type { AlertDialogContentEmits } from 'reka-ui'
import { reactiveOmit } from '@vueuse/core'
import { AlertDialogContent, AlertDialogOverlay, AlertDialogPortal, useForwardPropsEmits } from 'reka-ui'
import { glassClasses } from '../../lib/glass'
import { cn } from '../../lib/utils'
import { dialogContentClass, dialogOverlayClass } from '../dialog'

defineOptions({
  inheritAttrs: false,
})

const props = withDefaults(defineProps<AlertDialogContentProps>(), {
  glass: false,
})
const emits = defineEmits<AlertDialogContentEmits>()

const delegatedProps = reactiveOmit(props, 'portalTo', 'class', 'glass')
const forwarded = useForwardPropsEmits(delegatedProps, emits)
</script>

<template>
  <AlertDialogPortal :to="props.portalTo">
    <AlertDialogOverlay
      data-slot="alert-dialog-overlay"
      :class="dialogOverlayClass"
    />
    <!-- Reka focuses the Cancel button on open and never closes on outside pointer events. -->
    <AlertDialogContent
      data-slot="alert-dialog-content"
      data-elf-corner="lg"
      :data-glass="props.glass ? '' : undefined"
      v-bind="{ ...$attrs, ...forwarded }"
      :class="cn(dialogContentClass, 'sm:max-w-md', props.glass && [glassClasses, 'text-foreground'], props.class)"
    >
      <slot />
    </AlertDialogContent>
  </AlertDialogPortal>
</template>
