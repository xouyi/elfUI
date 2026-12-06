<script setup lang="ts">
import type { AlertDescriptionProps } from './index'
import { cn } from '../../lib/utils'
import { Primitive } from 'reka-ui'

const props = withDefaults(defineProps<AlertDescriptionProps>(), { as: 'div' })
</script>

<template>
  <Primitive
    :as="props.as"
    :as-child="props.asChild"
    data-slot="alert-description"
    :class="cn(
      'text-sm text-muted-foreground [&_p]:leading-relaxed',
      'group-data-[variant=destructive]/alert:text-foreground/80 group-data-[variant=success]/alert:text-foreground/80 group-data-[variant=warning]/alert:text-foreground/80',
      props.class,
    )"
  >
    <slot />
  </Primitive>
</template>
