<script setup lang="ts">
import type { PinInputGroupProps } from './index'
import { Primitive } from 'reka-ui'
import { cn } from '../../lib/utils'

const props = defineProps<PinInputGroupProps>()
</script>

<template>
  <Primitive
    data-slot="pin-input-group"
    role="group"
    :as="props.as"
    :as-child="props.asChild"
    :class="cn('flex items-center gap-2', props.class)"
  >
    <slot />
  </Primitive>
</template>
