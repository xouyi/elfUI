<script setup lang="ts">
import type { TableHeaderProps } from './index'
import { inject } from 'vue'
import { cn } from '../../lib/utils'
import { tableContextKey } from './index'
import { Primitive } from 'reka-ui'

const props = withDefaults(defineProps<TableHeaderProps>(), { as: 'thead' })
const context = inject(tableContextKey, { stack: false })
</script>

<template>
  <Primitive
    :as="props.as"
    :as-child="props.asChild"
    data-slot="table-header"
    :role="context.stack ? 'rowgroup' : undefined"
    :class="cn('bg-background [&_tr]:border-b', 'group-data-[stack=true]/table:max-sm:sr-only', props.class)"
  >
    <slot />
  </Primitive>
</template>
