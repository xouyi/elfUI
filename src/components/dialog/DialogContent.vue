<script setup lang="ts">
import type { DialogContentEmits, DialogContentProps } from 'reka-ui'
import type { HTMLAttributes } from 'vue'
import { X } from '@lucide/vue'
import type { ElfPortalProps } from '../../composables/use-elf-config'
import { reactiveOmit } from '@vueuse/core'
import { DialogClose, DialogContent, DialogPortal, useForwardPropsEmits } from 'reka-ui'
import { glassClasses } from '../../lib/glass'
import { useElfLocale } from '../../composables/use-elf-locale'
import { cn } from '../../lib/utils'
import { dialogContentClass } from './index'
import DialogOverlay from './DialogOverlay.vue'

defineOptions({
  inheritAttrs: false,
})

const props = withDefaults(defineProps<DialogContentProps & ElfPortalProps & {
  /** Extra classes, merged with the base classes through `cn()`. */
  class?: HTMLAttributes['class']
  /** Render the built-in close button in the top-right corner. */
  showCloseButton?: boolean
  /**
   * Frosted-glass surface: a translucent background with a backdrop blur, a soft edge and an inner top highlight, drawn
   * from the theme tokens `--elf-glass-*`. It falls back to the opaque surface when `backdrop-filter` is unsupported,
   * under `prefers-reduced-transparency: reduce` and in forced-colors mode. The element renders `data-glass`.
   */
  glass?: boolean
}>(), {
  showCloseButton: true,
  glass: false,
})
const emits = defineEmits<DialogContentEmits>()
const { t } = useElfLocale()
const delegatedProps = reactiveOmit(props, 'portalTo', 'class', 'showCloseButton', 'glass')
const forwarded = useForwardPropsEmits(delegatedProps, emits)
</script>

<template>
  <DialogPortal :to="props.portalTo">
    <DialogOverlay />
    <DialogContent
      data-slot="dialog-content"
      :data-glass="props.glass ? '' : undefined"
      v-bind="{ ...$attrs, ...forwarded }"
      :class="cn(
        dialogContentClass,
        props.glass && [glassClasses, 'text-foreground'],
        props.class,
      )"
    >
      <slot />
      <DialogClose
        v-if="props.showCloseButton"
        data-slot="dialog-close"
        class="absolute top-3 right-3 inline-flex size-8 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none disabled:pointer-events-none [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*=size-])]:size-4"
      >
        <X />
        <span class="sr-only">{{ t('close') }}</span>
      </DialogClose>
    </DialogContent>
  </DialogPortal>
</template>
