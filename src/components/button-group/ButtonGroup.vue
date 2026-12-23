<script setup lang="ts">
import type { ButtonGroupProps } from './index'
import { Primitive } from 'reka-ui'
import { cn } from '../../lib/utils'
import { buttonGroupVariants } from './index'

const props = withDefaults(defineProps<ButtonGroupProps>(), {
  orientation: 'horizontal',
})
</script>

<template>
  <Primitive
    data-slot="button-group"
    role="group"
    :data-orientation="props.orientation"
    :as="props.as"
    :as-child="props.asChild"
    :class="cn(buttonGroupVariants({ orientation: props.orientation }), props.class)"
  >
    <slot />
  </Primitive>
</template>
