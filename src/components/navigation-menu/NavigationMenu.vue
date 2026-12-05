<script setup lang="ts">
import type { NavigationMenuRootEmits } from 'reka-ui'
import type { NavigationMenuProps } from './index'
import { reactiveOmit } from '@vueuse/core'
import { NavigationMenuRoot, useForwardPropsEmits } from 'reka-ui'
import { provide, toRef } from 'vue'
import { cn } from '../../lib/utils'
import { navigationMenuContextKey } from './context'
import NavigationMenuViewport from './NavigationMenuViewport.vue'

const props = withDefaults(defineProps<NavigationMenuProps>(), {
  viewport: true,
  glass: false,
})
const emits = defineEmits<NavigationMenuRootEmits>()

const delegatedProps = reactiveOmit(props, 'class', 'viewport', 'glass')
const forwarded = useForwardPropsEmits(delegatedProps, emits)
provide(navigationMenuContextKey, { viewport: toRef(props, 'viewport'), glass: toRef(props, 'glass') })
</script>

<template>
  <NavigationMenuRoot
    v-slot="slotProps"
    data-slot="navigation-menu"
    :data-viewport="props.viewport"
    v-bind="forwarded"
    :class="cn('group/navigation-menu relative z-10 flex max-w-max flex-1 items-center justify-center', props.class)"
  >
    <slot v-bind="slotProps" />
    <NavigationMenuViewport v-if="props.viewport" :glass="props.glass" />
  </NavigationMenuRoot>
</template>
