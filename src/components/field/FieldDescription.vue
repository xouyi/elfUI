<script setup lang="ts">
import type { FieldDescriptionProps } from './index'
import { onBeforeUnmount } from 'vue'
import { cn } from '../../lib/utils'
import { useFieldContext } from './context'
import { Primitive } from 'reka-ui'

const props = withDefaults(defineProps<FieldDescriptionProps>(), { as: 'p' })
const field = useFieldContext()
const unregister = field?.register('description')
onBeforeUnmount(() => unregister?.())
</script>

<template>
  <Primitive
    :id="field?.descriptionId"
    :as="props.as"
    :as-child="props.asChild"
    data-slot="field-description"
    :class="cn('text-sm text-muted-foreground', props.class)"
  >
    <slot />
  </Primitive>
</template>
