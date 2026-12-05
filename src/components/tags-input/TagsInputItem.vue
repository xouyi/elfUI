<script setup lang="ts">
import type { TagsInputItemProps } from './index'
import { reactiveOmit } from '@vueuse/core'
import { TagsInputItem, useForwardProps } from 'reka-ui'
import { provide } from 'vue'
import { cn } from '../../lib/utils'
import { tagsInputItemContextKey } from './context'

const props = defineProps<TagsInputItemProps>()
const forwarded = useForwardProps(reactiveOmit(props, 'class'))
provide(tagsInputItemContextKey, { text: () => String(props.value) })
</script>

<template>
  <TagsInputItem
    data-slot="tags-input-item"
    v-bind="forwarded"
    :class="cn('inline-flex h-6 items-center gap-1 rounded-badge bg-secondary ps-2 pe-1 text-xs font-medium text-secondary-foreground ring-ring/50 data-[disabled]:bg-muted data-[disabled]:text-muted-foreground data-[state=active]:ring-3', props.class)"
  >
    <slot />
  </TagsInputItem>
</template>
