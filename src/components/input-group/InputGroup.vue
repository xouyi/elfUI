<script setup lang="ts">
import type { InputGroupProps } from './index'
import { Primitive } from 'reka-ui'
import { glassClasses } from '../../lib/glass'
import { cn } from '../../lib/utils'
import { inputGroupClass } from './index'

const props = withDefaults(defineProps<InputGroupProps>(), {
  glass: false,
  disabled: false,
})
</script>

<template>
  <Primitive
    data-slot="input-group"
    role="group"
    :as="props.as"
    :as-child="props.asChild"
    :data-glass="props.glass ? '' : undefined"
    :data-disabled="props.disabled ? '' : undefined"
    :class="cn(inputGroupClass, props.glass && glassClasses, props.class)"
  >
    <slot />
  </Primitive>
</template>
