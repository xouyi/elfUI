<script setup lang="ts">
import type { SelectContentEmits, SelectContentProps } from 'reka-ui'
import type { HTMLAttributes } from 'vue'
import type { ElfPortalProps } from '../../composables/use-elf-config'
import { reactiveOmit } from '@vueuse/core'
import { SelectContent, SelectPortal, SelectViewport, useForwardPropsEmits } from 'reka-ui'
import { glassClasses } from '../../lib/glass'
import { cn } from '../../lib/utils'
import SelectScrollDownButton from './SelectScrollDownButton.vue'
import SelectScrollUpButton from './SelectScrollUpButton.vue'

defineOptions({
  inheritAttrs: false,
})

const props = withDefaults(defineProps<SelectContentProps & ElfPortalProps & {
  /** Extra classes, merged with the base classes through `cn()`. */
  class?: HTMLAttributes['class']
  /**
   * Frosted-glass surface: a translucent background with a backdrop blur, a soft edge and an inner top highlight, drawn
   * from the theme tokens `--elf-glass-*`. Text uses `text-foreground`. It falls back to the opaque popover surface when
   * `backdrop-filter` is unsupported, under `prefers-reduced-transparency: reduce` and in forced-colors mode. The
   * element renders `data-glass`.
   */
  glass?: boolean
}>(), {
  position: 'popper',
  sideOffset: 4,
  glass: false,
})
const emits = defineEmits<SelectContentEmits>()

const delegatedProps = reactiveOmit(props, 'portalTo', 'class', 'glass')
const forwarded = useForwardPropsEmits(delegatedProps, emits)
</script>

<template>
  <SelectPortal :to="props.portalTo">
    <SelectContent
      data-slot="select-content"
      :data-glass="props.glass ? '' : undefined"
      v-bind="{ ...$attrs, ...forwarded }"
      :class="cn(
        'relative z-50 max-h-(--reka-select-content-available-height) min-w-32 origin-(--reka-select-content-transform-origin) overflow-x-hidden overflow-y-auto rounded-md border bg-popover text-popover-foreground shadow-md data-[state=closed]:animate-[elf-fade-out_100ms_ease-in_forwards] data-[state=open]:animate-[elf-fade-in_120ms_ease-out] motion-reduce:animate-none!',
        props.position === 'popper' && 'min-w-(--reka-select-trigger-width)',
        props.glass && [glassClasses, 'text-foreground'],
        props.class,
      )"
    >
      <SelectScrollUpButton />
      <SelectViewport :class="cn('p-1', props.position === 'popper' && 'w-full scroll-my-1')">
        <slot />
      </SelectViewport>
      <SelectScrollDownButton />
    </SelectContent>
  </SelectPortal>
</template>
