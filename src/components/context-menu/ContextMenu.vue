<script setup lang="ts">
import type { ContextMenuProps } from './index'
import type { ContextMenuRootEmits } from 'reka-ui'
import { ContextMenuRoot, useForwardPropsEmits } from 'reka-ui'

const props = defineProps<ContextMenuProps>()
const emits = defineEmits<ContextMenuRootEmits>()

const forwarded = useForwardPropsEmits(props, emits)
</script>

<template>
  <ContextMenuRoot
    v-slot="slotProps"
    data-slot="context-menu"
    v-bind="forwarded"
  >
    <slot v-bind="slotProps" />
  </ContextMenuRoot>
</template>
