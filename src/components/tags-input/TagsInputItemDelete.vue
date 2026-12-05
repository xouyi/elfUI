<script setup lang="ts">
import type { TagsInputItemDeleteProps } from './index'
import { X } from '@lucide/vue'
import { reactiveOmit } from '@vueuse/core'
import { TagsInputItemDelete, useForwardProps } from 'reka-ui'
import { useElfLocale } from '../../composables/use-elf-locale'
import { cn } from '../../lib/utils'
import { useTagsInputItemContext } from './context'

const props = defineProps<TagsInputItemDeleteProps>()
const forwarded = useForwardProps(reactiveOmit(props, 'class', 'label'))
const { t } = useElfLocale()
const item = useTagsInputItemContext()
</script>

<template>
  <TagsInputItemDelete
    data-slot="tags-input-item-delete"
    v-bind="forwarded"
    :aria-label="props.label ?? (item ? t('removeItem', { item: item.text() }) : t('remove'))"
    :aria-labelledby="undefined"
    :class="cn('inline-flex size-4 shrink-0 items-center justify-center rounded-sm outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:ring-3 focus-visible:ring-ring/50 [&_svg]:size-3', props.class)"
  >
    <slot>
      <X aria-hidden="true" />
    </slot>
  </TagsInputItemDelete>
</template>
