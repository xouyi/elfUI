<script setup lang="ts">
import type { InputGroupProps } from './index'
import { Primitive } from 'reka-ui'
import { computed } from 'vue'
import { glassClasses } from '../../lib/glass'
import { cn } from '../../lib/utils'
import { inputGroupClass, inputGroupVariantClasses } from './index'

const props = withDefaults(defineProps<InputGroupProps>(), {
  variant: 'default',
  glass: false,
  disabled: false,
})
// The underline variant has no surface, so there is nothing to frost.
const glass = computed(() => props.glass && props.variant !== 'underline')
</script>

<template>
  <Primitive
    data-slot="input-group"
    data-elf-corner="flat"
    role="group"
    :as="props.as"
    :as-child="props.asChild"
    :data-variant="props.variant !== 'default' ? props.variant : undefined"
    :data-glass="glass ? '' : undefined"
    :data-disabled="props.disabled ? '' : undefined"
    :class="cn(inputGroupClass, inputGroupVariantClasses[props.variant], glass && glassClasses, props.class)"
  >
    <slot />
  </Primitive>
</template>
