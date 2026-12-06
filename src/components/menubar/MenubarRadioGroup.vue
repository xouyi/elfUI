<script setup lang="ts">
import type { MenubarRadioGroupProps } from './index'
import type { MenubarRadioGroupEmits } from 'reka-ui'
import { MenubarRadioGroup, useForwardPropsEmits } from 'reka-ui'

const props = defineProps<MenubarRadioGroupProps>()
const emits = defineEmits<MenubarRadioGroupEmits>()

const forwarded = useForwardPropsEmits(props, emits)
</script>

<template>
  <MenubarRadioGroup data-slot="menubar-radio-group" v-bind="forwarded">
    <slot />
  </MenubarRadioGroup>
</template>
