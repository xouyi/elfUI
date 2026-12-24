<script setup lang="ts">
import type { SelectContentProps } from './index'
import type { SelectContentEmits } from 'reka-ui'
import { reactiveOmit } from '@vueuse/core'
import { SelectContent, SelectPortal, SelectViewport, useForwardPropsEmits } from 'reka-ui'
import { glassClasses } from '../../lib/glass'
import { cn } from '../../lib/utils'
import SelectScrollDownButton from './SelectScrollDownButton.vue'
import SelectScrollUpButton from './SelectScrollUpButton.vue'

defineOptions({
  inheritAttrs: false,
})

const props = withDefaults(defineProps<SelectContentProps>(), {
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
      data-elf-corner="sm"
      :data-glass="props.glass ? '' : undefined"
      v-bind="{ ...$attrs, ...forwarded }"
      :class="cn(
        'relative z-50 max-h-(--reka-select-content-available-height) max-w-(--reka-select-content-available-width) min-w-32 origin-(--reka-select-content-transform-origin) overflow-x-hidden overflow-y-auto rounded-md border bg-popover text-popover-foreground shadow-md data-[state=closed]:animate-[elf-fade-out_var(--elf-duration-instant)_var(--elf-ease-out)_forwards] data-[state=open]:animate-[elf-zoom-in_var(--elf-duration-fast)_var(--elf-ease-out)] motion-reduce:animate-none!',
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
