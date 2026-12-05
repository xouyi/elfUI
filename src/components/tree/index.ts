import type { PrimitiveProps, TreeItemProps as RekaTreeItemProps } from 'reka-ui'
import type { HTMLAttributes } from 'vue'

export { default as Tree } from './Tree.vue'
export { default as TreeItem } from './TreeItem.vue'

/** One node of the tree data. Any shape works as long as `getKey`, `getChildren` and `getLabel` can read it. */
export type TreeNode = Record<string, any>

/** Classes of one row. `--elf-tree-indent` (default 1rem) is the indentation per level. */
export const treeItemClass = 'group/tree-item relative flex min-h-8 cursor-pointer items-center gap-1.5 rounded-sm py-1 pe-2 text-sm text-foreground outline-none select-none hover:bg-accent/50 focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:ring-inset data-[selected]:bg-accent data-[selected]:text-accent-foreground data-[disabled]:cursor-not-allowed data-[disabled]:opacity-50'

export interface TreeProps extends PrimitiveProps {
  /** The root nodes. Children are read with `getChildren`. */
  items: TreeNode[]
  /** Unique key of a node. Defaults to `node.id`. */
  getKey?: (item: TreeNode) => string
  /** Children of a node. A node whose result is an array (even an empty one) is expandable. Defaults to `node.children`. */
  getChildren?: (item: TreeNode) => TreeNode[] | undefined
  /** Text of a node. Defaults to `node.label`, then `node.name`, then the key. */
  getLabel?: (item: TreeNode) => string
  /** Whether a node is disabled. Defaults to `node.disabled`. */
  getDisabled?: (item: TreeNode) => boolean
  /** Selected node (or nodes with `multiple`), bound with `v-model`. */
  modelValue?: TreeNode | TreeNode[]
  /** Initially selected node(s) when uncontrolled. */
  defaultValue?: TreeNode | TreeNode[]
  /** Keys of the expanded nodes, bound with `v-model:expanded`. */
  expanded?: string[]
  /** Initially expanded keys when uncontrolled. */
  defaultExpanded?: string[]
  /** Allow selecting several nodes. Sets `aria-multiselectable`. */
  multiple?: boolean
  /**
   * What a click does to the selection. `toggle` adds or removes the node, `replace` selects only that node.
   * Defaults to `replace` for a single selection and `toggle` with `multiple`.
   */
  selectionBehavior?: 'toggle' | 'replace'
  /** With `multiple`, selecting a node also selects every descendant. */
  propagateSelect?: boolean
  /** With `multiple`, selecting every child selects the parent and a partly selected parent is indeterminate. */
  bubbleSelect?: boolean
  /** Disable every node. */
  disabled?: boolean
  /** Wrap the focus from the last node to the first and back. */
  loop?: boolean
  /** Reading direction. Defaults to the locale direction. */
  dir?: 'ltr' | 'rtl'
  /** Show a folder icon on expandable nodes and a file icon on leaves. Replace them with the `icon` slot. */
  icons?: boolean
  /**
   * Frosted-glass surface: a translucent background with a backdrop blur, a soft edge and an inner top highlight, drawn
   * from the theme tokens `--elf-glass-*`. It falls back to the opaque surface when `backdrop-filter` is unsupported,
   * under `prefers-reduced-transparency: reduce` and in forced-colors mode. The tree renders `data-glass`.
   */
  glass?: boolean
  /** Extra classes, merged with the base classes through `cn()`. */
  class?: HTMLAttributes['class']
}

export interface TreeItemProps extends RekaTreeItemProps<TreeNode> {
  /** Extra classes, merged with the base classes through `cn()`. */
  class?: HTMLAttributes['class']
}
