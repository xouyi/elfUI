<script setup lang="ts">
import type { AlertDialogContentEmits, AlertDialogContentProps } from 'reka-ui'
import type { HTMLAttributes } from 'vue'
import { reactiveOmit } from '@vueuse/core'
import { AlertDialogContent, AlertDialogOverlay, AlertDialogPortal, useForwardPropsEmits } from 'reka-ui'
import { glassClasses } from '../../lib/glass'
import { cn } from '../../lib/utils'
import { dialogContentClass, dialogOverlayClass } from '../dialog'

defineOptions({
  inheritAttrs: false,
})

const props = withDefaults(defineProps<AlertDialogContentProps & {
  /** Extra classes, merged with the base classes through `cn()`. */
  class?: HTMLAttributes['class']
  /**
   * Frosted-glass surface: a translucent background with a backdrop blur, a soft edge and an inner top highlight, drawn
   * from the theme tokens `--elf-glass-*`. It falls back to the opaque surface when `backdrop-filter` is unsupported,
   * under `prefers-reduced-transparency: reduce` and in forced-colors mode. The element renders `data-glass`.
   */
  glass?: boolean
}>(), {
  glass: false,
})
const emits = defineEmits<AlertDialogContentEmits>()

const delegatedProps = reactiveOmit(props, 'class', 'glass')
const forwarded = useForwardPropsEmits(delegatedProps, emits)
</script>

<template>
  <AlertDialogPortal>
    <AlertDialogOverlay
      data-slot="alert-dialog-overlay"
      :class="dialogOverlayClass"
    />
    <!-- Reka focuses the Cancel button on open and never closes on outside pointer events. -->
    <AlertDialogContent
      data-slot="alert-dialog-content"
      :data-glass="props.glass ? '' : undefined"
      v-bind="{ ...$attrs, ...forwarded }"
      :class="cn(dialogContentClass, 'sm:max-w-md', props.glass && [glassClasses, 'text-foreground'], props.class)"
    >
      <slot />
    </AlertDialogContent>
  </AlertDialogPortal>
</template>
