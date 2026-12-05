<script setup lang="ts">
import type { InputGroupButtonProps } from './index'
import { cn } from '../../lib/utils'
import { Button } from '../button'
import { inputGroupButtonVariants } from './index'

const props = withDefaults(defineProps<InputGroupButtonProps>(), {
  size: 'xs',
  variant: 'ghost',
  type: 'button',
})
</script>

<template>
  <Button
    data-slot="input-group-button"
    :data-size="props.size"
    :as="props.as"
    :as-child="props.asChild"
    :variant="props.variant"
    :type="props.type"
    :disabled="props.disabled"
    size="sm"
    :class="cn(inputGroupButtonVariants({ size: props.size }), props.class)"
  >
    <slot />
  </Button>
</template>
