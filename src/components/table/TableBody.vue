<script setup lang="ts">
import type { TableBodyProps } from './index'
import { inject } from 'vue'
import { cn } from '../../lib/utils'
import { tableContextKey } from './index'
import { Primitive } from 'reka-ui'

const props = withDefaults(defineProps<TableBodyProps>(), { as: 'tbody' })
const context = inject(tableContextKey, { stack: false })
</script>

<template>
  <Primitive
    :as="props.as"
    :as-child="props.asChild"
    data-slot="table-body"
    :role="context.stack ? 'rowgroup' : undefined"
    :class="cn('[&_tr:last-child]:border-0', 'group-data-[stack=true]/table:max-sm:block group-data-[stack=true]/table:max-sm:space-y-3', props.class)"
  >
    <slot />
  </Primitive>
</template>
