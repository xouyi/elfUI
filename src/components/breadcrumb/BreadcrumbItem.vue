<script setup lang="ts">
import type { BreadcrumbItemProps } from './index'
import { cn } from '../../lib/utils'

const props = defineProps<BreadcrumbItemProps>()
</script>

<template>
  <li
    data-slot="breadcrumb-item"
    :class="cn('inline-flex max-w-full min-w-0 items-center gap-1.5', props.class)"
  >
    <slot />
  </li>
</template>
