<script setup lang="ts">
import type { SplitterHandleProps } from './index'
import { reactiveOmit } from '@vueuse/core'
import { GripVertical } from '@lucide/vue'
import { SplitterResizeHandle, useForwardProps } from 'reka-ui'
import { useElfLocale } from '../../composables/use-elf-locale'
import { cn } from '../../lib/utils'
import { splitterHandleClass } from './index'

const props = withDefaults(defineProps<SplitterHandleProps>(), {
  showHandle: false,
})
const { t } = useElfLocale()

const delegatedProps = reactiveOmit(props, 'class', 'showHandle', 'label')
const forwarded = useForwardProps(delegatedProps)
</script>

<template>
  <SplitterResizeHandle
    data-slot="splitter-handle"
    v-bind="forwarded"
    :aria-label="props.label ?? t('resize')"
    :class="cn(splitterHandleClass, props.class)"
  >
    <slot>
      <span
        v-if="props.showHandle"
        aria-hidden="true"
        data-slot="splitter-grip"
        class="z-10 flex h-6 w-3.5 items-center justify-center rounded-sm border border-border bg-background text-muted-foreground in-data-[orientation=vertical]:h-3.5 in-data-[orientation=vertical]:w-6"
      >
        <GripVertical class="size-3 in-data-[orientation=vertical]:rotate-90" />
      </span>
    </slot>
  </SplitterResizeHandle>
</template>
