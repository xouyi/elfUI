<script setup lang="ts">
import type { InputGroupTextProps } from './index'
import { Primitive } from 'reka-ui'
import { cn } from '../../lib/utils'

const props = withDefaults(defineProps<InputGroupTextProps>(), {
  as: 'span',
})
</script>

<template>
  <Primitive
    data-slot="input-group-text"
    :as="props.as"
    :as-child="props.asChild"
    :class="cn('flex items-center gap-2 text-sm text-muted-foreground [&_svg]:pointer-events-none [&_svg:not([class*=size-])]:size-4', props.class)"
  >
    <slot />
  </Primitive>
</template>
