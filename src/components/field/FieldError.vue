<script setup lang="ts">
import type { FieldErrorProps } from './index'
import { onBeforeUnmount } from 'vue'
import { cn } from '../../lib/utils'
import { useFieldContext } from './context'
import { Primitive } from 'reka-ui'

const props = withDefaults(defineProps<FieldErrorProps>(), { as: 'div' })
const field = useFieldContext()
const unregister = field?.register('error')
onBeforeUnmount(() => unregister?.())
</script>

<template>
  <Primitive
    :id="field?.errorId"
    :as="props.as"
    :as-child="props.asChild"
    data-slot="field-error"
    role="alert"
    :class="cn('text-sm text-destructive-text', props.class)"
  >
    <slot />
  </Primitive>
</template>
