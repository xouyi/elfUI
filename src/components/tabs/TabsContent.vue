<script setup lang="ts">
import type { TabsContentProps } from './index'
import { reactiveOmit } from '@vueuse/core'
import { TabsContent } from 'reka-ui'
import { cn } from '../../lib/utils'

const props = defineProps<TabsContentProps>()
const delegatedProps = reactiveOmit(props, 'class')
</script>

<template>
  <TabsContent
    data-slot="tabs-content"
    v-bind="delegatedProps"
    :class="cn('flex-1 wrap-break-word outline-none focus-visible:ring-3 focus-visible:ring-ring/50', props.class)"
  >
    <slot />
  </TabsContent>
</template>
