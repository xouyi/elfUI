<script setup lang="ts">
import type { BreadcrumbPageProps } from './index'
import { cn } from '../../lib/utils'

const props = defineProps<BreadcrumbPageProps>()
</script>

<template>
  <span
    data-slot="breadcrumb-page"
    role="link"
    aria-disabled="true"
    aria-current="page"
    :class="cn('min-w-0 font-normal text-foreground wrap-anywhere', props.class)"
  >
    <slot />
  </span>
</template>
