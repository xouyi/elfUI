<script setup lang="ts">
import type { SkeletonProps } from './index'
import { cn } from '../../lib/utils'
import { Primitive } from 'reka-ui'

const props = withDefaults(defineProps<SkeletonProps>(), { as: 'div' })
</script>

<template>
  <Primitive
    :as="props.as"
    data-slot="skeleton"
    data-elf-corner="flat"
    aria-hidden="true"
    :class="cn('animate-pulse rounded-md bg-accent motion-reduce:animate-none', props.class)"
  />
</template>
