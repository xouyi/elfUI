<script setup lang="ts">
import type { DialogHeaderProps } from './index'
import { cn } from '../../lib/utils'
import { Primitive } from 'reka-ui'

const props = withDefaults(defineProps<DialogHeaderProps>(), { as: 'div' })
</script>

<template>
  <Primitive
    :as="props.as"
    :as-child="props.asChild"
    data-slot="dialog-header"
    :class="cn('flex flex-col gap-2 text-center sm:text-left', props.class)"
  >
    <slot />
  </Primitive>
</template>
