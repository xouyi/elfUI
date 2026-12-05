<script setup lang="ts">
import type { TagsInputInputProps } from './index'
import { reactiveOmit } from '@vueuse/core'
import { TagsInputInput, useForwardProps } from 'reka-ui'
import { cn } from '../../lib/utils'

const props = defineProps<TagsInputInputProps>()
const forwarded = useForwardProps(reactiveOmit(props, 'class'))
</script>

<template>
  <TagsInputInput
    data-slot="tags-input-input"
    v-bind="forwarded"
    :class="cn('min-w-24 flex-1 border-0 bg-transparent px-1 py-0.5 outline-none selection:bg-primary selection:text-primary-foreground placeholder:text-muted-foreground disabled:cursor-not-allowed', props.class)"
  />
</template>
