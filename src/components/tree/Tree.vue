<script setup lang="ts">
import type { TreeRootEmits } from 'reka-ui'
import type { TreeNode, TreeProps } from './index'
import { reactiveOmit } from '@vueuse/core'
import { ChevronRight, File, Folder, FolderOpen } from '@lucide/vue'
import { TreeRoot, useForwardPropsEmits } from 'reka-ui'
import { computed } from 'vue'
import { glassClasses } from '../../lib/glass'
import { cn } from '../../lib/utils'
import TreeItem from './TreeItem.vue'

const props = withDefaults(defineProps<TreeProps>(), {
  getKey: (item: TreeNode) => item.id,
  getChildren: (item: TreeNode) => item.children,
  getLabel: undefined,
  getDisabled: undefined,
  selectionBehavior: undefined,
  icons: true,
  glass: false,
})
const emits = defineEmits<TreeRootEmits>()

defineSlots<{
  /** Content of one row after the expand chevron. Replaces the icon and the label. */
  item?: (props: { item: TreeNode, level: number, hasChildren: boolean, isExpanded: boolean, isSelected: boolean, isIndeterminate: boolean | undefined, isDisabled: boolean, toggle: () => void, select: () => void }) => unknown
  /** Icon of one row. Defaults to a folder (open or closed) for expandable nodes and a file for leaves. */
  icon?: (props: { item: TreeNode, hasChildren: boolean, isExpanded: boolean, isSelected: boolean }) => unknown
}>()

const delegatedProps = reactiveOmit(props, 'class', 'glass', 'icons', 'getLabel', 'getDisabled', 'selectionBehavior')
const forwarded = useForwardPropsEmits(delegatedProps, emits)
const behavior = computed(() => props.selectionBehavior ?? (props.multiple ? 'toggle' : 'replace'))

const labelOf = (item: TreeNode) => props.getLabel?.(item) ?? item.label ?? item.name ?? props.getKey(item)
const disabledOf = (item: TreeNode) => props.getDisabled?.(item) ?? !!item.disabled
</script>

<template>
  <TreeRoot
    v-slot="{ flattenItems }"
    data-slot="tree"
    :data-elf-corner="props.glass ? 'md' : undefined"
    :data-glass="props.glass ? '' : undefined"
    v-bind="forwarded"
    :selection-behavior="behavior"
    :class="cn('flex flex-col p-1', props.glass && ['rounded-md', glassClasses], props.class)"
  >
    <TreeItem
      v-for="node in flattenItems"
      :key="node._id"
      v-slot="{ isExpanded, isSelected, isIndeterminate, isDisabled, handleToggle, handleSelect }"
      v-bind="node.bind"
      :disabled="disabledOf(node.value)"
    >
      <span
        v-for="guide in node.level - 1"
        :key="guide"
        aria-hidden="true"
        data-slot="tree-guide"
        class="pointer-events-none absolute inset-y-0 w-px bg-border"
        :style="{ insetInlineStart: `calc(${guide - 1} * var(--elf-tree-indent, 1rem) + 1rem)` }"
      />
      <span
        v-if="node.hasChildren"
        aria-hidden="true"
        data-slot="tree-chevron"
        class="flex size-4 shrink-0 items-center justify-center text-muted-foreground"
        @click.stop="handleToggle"
      >
        <ChevronRight class="size-4 motion-safe:transition-transform rtl:rotate-180" :class="isExpanded && 'rotate-90 rtl:rotate-90'" />
      </span>
      <span v-else aria-hidden="true" class="size-4 shrink-0" />
      <slot
        name="item"
        :item="node.value"
        :level="node.level"
        :has-children="node.hasChildren"
        :is-expanded="isExpanded"
        :is-selected="isSelected"
        :is-indeterminate="isIndeterminate"
        :is-disabled="isDisabled"
        :toggle="handleToggle"
        :select="handleSelect"
      >
        <span v-if="props.icons" aria-hidden="true" data-slot="tree-icon" class="flex shrink-0 items-center text-muted-foreground group-data-[selected]/tree-item:text-accent-foreground">
          <slot name="icon" :item="node.value" :has-children="node.hasChildren" :is-expanded="isExpanded" :is-selected="isSelected">
            <component :is="node.hasChildren ? (isExpanded ? FolderOpen : Folder) : File" class="size-4" />
          </slot>
        </span>
        <span data-slot="tree-label" class="min-w-0 flex-1 truncate">{{ labelOf(node.value) }}</span>
      </slot>
    </TreeItem>
  </TreeRoot>
</template>
