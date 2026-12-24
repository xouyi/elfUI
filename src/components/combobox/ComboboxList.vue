<script setup lang="ts">
import type { ComboboxListProps } from './index'
import type { ComboboxContentEmits } from 'reka-ui'
import { reactiveOmit } from '@vueuse/core'
import { ComboboxContent, ComboboxPortal, ComboboxViewport, useForwardPropsEmits } from 'reka-ui'
import { glassClasses } from '../../lib/glass'
import { cn } from '../../lib/utils'

defineOptions({
  inheritAttrs: false,
})

const props = withDefaults(defineProps<ComboboxListProps>(), {
  position: 'popper',
  sideOffset: 4,
  glass: false,
})
const emits = defineEmits<ComboboxContentEmits>()

const delegatedProps = reactiveOmit(props, 'portalTo', 'class', 'glass')
const forwarded = useForwardPropsEmits(delegatedProps, emits)
</script>

<template>
  <ComboboxPortal :to="props.portalTo">
    <ComboboxContent
      data-slot="combobox-list"
      data-elf-corner="sm"
      :data-glass="props.glass ? '' : undefined"
      v-bind="{ ...$attrs, ...forwarded }"
      :class="cn(
        'relative z-50 max-h-(--reka-combobox-content-available-height) max-w-(--reka-combobox-content-available-width) min-w-32 origin-(--reka-combobox-content-transform-origin) overflow-x-hidden overflow-y-auto rounded-md border bg-popover text-popover-foreground shadow-md data-[state=closed]:animate-[elf-fade-out_var(--elf-duration-instant)_var(--elf-ease-out)_forwards] data-[state=open]:animate-[elf-zoom-in_var(--elf-duration-fast)_var(--elf-ease-out)] motion-reduce:animate-none!',
        props.position === 'popper' && 'w-(--reka-combobox-trigger-width) max-h-72',
        props.glass && [glassClasses, 'text-foreground'],
        props.class,
      )"
    >
      <ComboboxViewport class="p-1">
        <slot />
      </ComboboxViewport>
    </ComboboxContent>
  </ComboboxPortal>
</template>
