<script setup lang="ts">
import type { ButtonProps } from './index'
import { Primitive } from 'reka-ui'
import { cn } from '../../lib/utils'
import { Spinner } from '../spinner'
import { buttonVariants } from './index'

const props = withDefaults(defineProps<ButtonProps>(), {
  as: 'button',
  variant: 'default',
  size: 'default',
  glow: false,
  glass: false,
  morph: false,
  loading: false,
})
</script>

<template>
  <Primitive
    data-slot="button"
    data-elf-corner=""
    :data-variant="props.variant"
    :data-size="props.size"
    :data-glow="props.glow ? '' : undefined"
    :data-glass="props.glass ? '' : undefined"
    :data-morph="props.morph ? '' : undefined"
    :data-loading="props.loading ? '' : undefined"
    :aria-busy="props.loading ? 'true' : undefined"
    :aria-disabled="props.loading && props.asChild ? 'true' : undefined"
    :disabled="props.loading && !props.asChild && props.as === 'button' ? true : undefined"
    :as="props.as"
    :as-child="props.asChild"
    :class="cn(buttonVariants({ variant: props.variant, size: props.size, glow: props.glow, glass: props.glass, morph: props.morph }), props.loading && 'data-loading:pointer-events-none', props.loading && props.size === 'icon' && '[&>:not([data-slot=spinner])]:hidden', props.class)"
  >
    <template v-if="props.loading && !props.asChild">
      <Spinner aria-hidden="true" />
      <slot />
    </template>
    <slot v-else />
  </Primitive>
</template>
