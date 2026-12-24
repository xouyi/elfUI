<script setup lang="ts">
import type { AlertProps } from './index'
import { BadgeInfo, CircleAlert, CircleCheck, Info, TriangleAlert } from '@lucide/vue'
import { computed } from 'vue'
import { cn } from '../../lib/utils'
import { alertVariants } from './index'
import { Primitive } from 'reka-ui'

const props = withDefaults(defineProps<AlertProps>(), {
  as: 'div',
  variant: 'default',
  showIcon: true,
  glass: false,
})

const icons = { default: Info, destructive: CircleAlert, success: CircleCheck, warning: TriangleAlert, info: BadgeInfo }
const role = computed(() => {
  if (props.role === 'none')
    return undefined
  return props.role ?? (props.variant === 'destructive' ? 'alert' : 'status')
})
</script>

<template>
  <Primitive
    :as="props.as"
    data-slot="alert"
    data-elf-corner="md"
    :data-variant="props.variant"
    :role="role"
    :data-glass="props.glass ? '' : undefined"
    :class="cn(alertVariants({ variant: props.variant, glass: props.glass }), props.class)"
  >
    <span
      v-if="props.showIcon"
      data-slot="alert-icon"
      aria-hidden="true"
      class="mt-0.5 shrink-0 group-data-[variant=destructive]/alert:text-destructive-text group-data-[variant=success]/alert:text-success-text group-data-[variant=warning]/alert:text-warning-text group-data-[variant=info]/alert:text-info-text [&_svg]:size-4"
    >
      <slot name="icon">
        <component :is="icons[props.variant ?? 'default']" />
      </slot>
    </span>
    <div data-slot="alert-content" class="grid min-w-0 flex-1 gap-1">
      <slot />
    </div>
  </Primitive>
</template>
