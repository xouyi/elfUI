<script setup lang="ts">
import type { TagsInputClearProps } from './index'
import { X } from '@lucide/vue'
import { reactiveOmit } from '@vueuse/core'
import { TagsInputClear, useForwardProps } from 'reka-ui'
import { useElfLocale } from '../../composables/use-elf-locale'
import { cn } from '../../lib/utils'

const props = defineProps<TagsInputClearProps>()
const forwarded = useForwardProps(reactiveOmit(props, 'class', 'label'))
const { t } = useElfLocale()
</script>

<template>
  <TagsInputClear
    data-slot="tags-input-clear"
    v-bind="forwarded"
    :aria-label="props.label ?? t('clear')"
    :class="cn('ms-auto inline-flex size-6 shrink-0 items-center justify-center rounded-sm text-muted-foreground outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:ring-3 focus-visible:ring-ring/50 disabled:pointer-events-none disabled:opacity-50 [&_svg]:size-4', props.class)"
  >
    <slot>
      <X aria-hidden="true" />
    </slot>
  </TagsInputClear>
</template>
