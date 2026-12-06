<script setup lang="ts">
import type { TableFooterProps } from './index'
import { inject } from 'vue'
import { cn } from '../../lib/utils'
import { tableContextKey } from './index'
import { Primitive } from 'reka-ui'

const props = withDefaults(defineProps<TableFooterProps>(), { as: 'tfoot' })
const context = inject(tableContextKey, { stack: false })
</script>

<template>
  <Primitive
    :as="props.as"
    :as-child="props.asChild"
    data-slot="table-footer"
    :role="context.stack ? 'rowgroup' : undefined"
    :class="cn('border-t bg-muted/50 font-medium [&>tr]:last:border-b-0', 'group-data-[stack=true]/table:max-sm:mt-3 group-data-[stack=true]/table:max-sm:block', props.class)"
  >
    <slot />
  </Primitive>
</template>
