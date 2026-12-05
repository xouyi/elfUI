<script setup lang="ts">
import type { PinInputSeparatorProps } from './index'
import { Minus } from '@lucide/vue'
import { Primitive } from 'reka-ui'
import { cn } from '../../lib/utils'

const props = defineProps<PinInputSeparatorProps>()
</script>

<template>
  <Primitive
    data-slot="pin-input-separator"
    aria-hidden="true"
    :as="props.as"
    :as-child="props.asChild"
    :class="cn('flex items-center text-muted-foreground [&_svg]:size-4', props.class)"
  >
    <slot>
      <Minus />
    </slot>
  </Primitive>
</template>
