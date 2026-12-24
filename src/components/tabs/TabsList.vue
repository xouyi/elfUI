<script setup lang="ts">
import type { TabsListProps } from './index'
import { reactiveOmit } from '@vueuse/core'
import { TabsList } from 'reka-ui'
import { glassClasses } from '../../lib/glass'
import { cn } from '../../lib/utils'

const props = defineProps<TabsListProps>()
const delegatedProps = reactiveOmit(props, 'class', 'glass')
</script>

<template>
  <TabsList
    data-slot="tabs-list"
    data-elf-corner="flat"
    v-bind="delegatedProps"
    :data-glass="props.glass ? '' : undefined"
    :class="cn('group/tabs-list inline-flex h-9 w-fit max-w-full items-center justify-start overflow-x-auto overflow-y-hidden rounded-lg bg-muted p-0.75 text-muted-foreground', props.glass && glassClasses, props.class)"
  >
    <slot />
  </TabsList>
</template>
