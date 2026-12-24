<script setup lang="ts">
import type { ButtonGroupTextProps } from './index'
import { Primitive } from 'reka-ui'
import { cn } from '../../lib/utils'

const props = withDefaults(defineProps<ButtonGroupTextProps>(), {
  as: 'div',
})
</script>

<template>
  <Primitive
    data-slot="button-group-text"
    data-elf-corner="flat"
    :as="props.as"
    :as-child="props.asChild"
    :class="cn('flex items-center gap-2 rounded-md border border-field bg-muted px-3 text-sm font-medium text-foreground [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*=size-])]:size-4', props.class)"
  >
    <slot />
  </Primitive>
</template>
