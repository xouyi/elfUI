<script setup lang="ts">
import type { TagsInputItemTextProps } from './index'
import { reactiveOmit } from '@vueuse/core'
import { TagsInputItemText, useForwardProps } from 'reka-ui'
import { cn } from '../../lib/utils'

const props = defineProps<TagsInputItemTextProps>()
const forwarded = useForwardProps(reactiveOmit(props, 'class'))
</script>

<template>
  <TagsInputItemText
    data-slot="tags-input-item-text"
    v-bind="forwarded"
    :class="cn('max-w-48 truncate', props.class)"
  />
</template>
