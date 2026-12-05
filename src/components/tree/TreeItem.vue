<script setup lang="ts">
import type { TreeItemEmits } from 'reka-ui'
import type { TreeNode, TreeItemProps } from './index'
import { reactiveOmit } from '@vueuse/core'
import { TreeItem, useForwardPropsEmits } from 'reka-ui'
import { cn } from '../../lib/utils'
import { treeItemClass } from './index'

const props = defineProps<TreeItemProps>()
const emits = defineEmits<TreeItemEmits<TreeNode>>()

const delegatedProps = reactiveOmit(props, 'class')
const forwarded = useForwardPropsEmits(delegatedProps, emits)
</script>

<template>
  <TreeItem
    v-slot="slotProps"
    data-slot="tree-item"
    v-bind="forwarded"
    :style="{ paddingInlineStart: `calc(${props.level - 1} * var(--elf-tree-indent, 1rem) + 0.5rem)` }"
    :class="cn(treeItemClass, props.class)"
  >
    <slot v-bind="slotProps" />
  </TreeItem>
</template>
