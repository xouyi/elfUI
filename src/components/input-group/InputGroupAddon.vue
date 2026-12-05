<script setup lang="ts">
import type { InputGroupAddonProps } from './index'
import { Primitive } from 'reka-ui'
import { cn } from '../../lib/utils'
import { inputGroupAddonVariants } from './index'

const props = withDefaults(defineProps<InputGroupAddonProps>(), {
  align: 'start',
})

// A click on the addon (not on a button inside it) moves focus to the wrapped control, like a label would.
function focusControl(event: MouseEvent) {
  const target = event.target as HTMLElement
  if (target.closest('button, a, input, textarea'))
    return
  const group = (event.currentTarget as HTMLElement).parentElement
  group?.querySelector<HTMLElement>('input, textarea')?.focus()
}
</script>

<template>
  <Primitive
    data-slot="input-group-addon"
    :data-align="props.align"
    :as="props.as"
    :as-child="props.asChild"
    :class="cn(inputGroupAddonVariants({ align: props.align }), props.class)"
    @click="focusControl"
  >
    <slot />
  </Primitive>
</template>
