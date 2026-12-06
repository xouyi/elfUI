<script setup lang="ts">
import type { AlertTitleProps } from './index'
import { cn } from '../../lib/utils'
import { Primitive } from 'reka-ui'

const props = withDefaults(defineProps<AlertTitleProps>(), { as: 'div' })
</script>

<template>
  <Primitive
    :as="props.as"
    :as-child="props.asChild"
    data-slot="alert-title"
    :class="cn(
      'leading-snug font-medium tracking-tight',
      'group-data-[variant=destructive]/alert:text-destructive-text group-data-[variant=success]/alert:text-success-text group-data-[variant=warning]/alert:text-warning-text group-data-[variant=info]/alert:text-info-text',
      props.class,
    )"
  >
    <slot />
  </Primitive>
</template>
