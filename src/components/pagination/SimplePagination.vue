<script setup lang="ts">
import type { PaginationRootEmits } from 'reka-ui'
import type { SimplePaginationProps } from './index'
import { ChevronLeft, ChevronRight } from '@lucide/vue'
import { reactiveOmit } from '@vueuse/core'
import { PaginationNext, PaginationPrev, PaginationRoot, useForwardPropsEmits } from 'reka-ui'
import { useElfLocale } from '../../composables/use-elf-locale'
import { cn } from '../../lib/utils'
import { buttonVariants } from '../button'

const props = defineProps<SimplePaginationProps>()
const emits = defineEmits<PaginationRootEmits>()
const { t } = useElfLocale()
const delegatedProps = reactiveOmit(props, 'class', 'label', 'previousLabel', 'nextLabel')
const forwarded = useForwardPropsEmits(delegatedProps, emits)
</script>

<template>
  <PaginationRoot
    v-slot="{ page, pageCount }"
    data-slot="simple-pagination"
    :aria-label="props.label ?? t('pagination')"
    v-bind="forwarded"
    :class="cn('flex w-full items-center justify-between gap-2', props.class)"
  >
    <PaginationPrev
      data-slot="simple-pagination-prev"
      data-elf-corner=""
      :aria-label="props.previousLabel ?? t('previous')"
      :class="buttonVariants({ variant: 'outline', size: 'default' })"
    >
      <ChevronLeft aria-hidden="true" />
      <span class="hidden sm:inline">{{ props.previousLabel ?? t('previous') }}</span>
    </PaginationPrev>
    <p data-slot="simple-pagination-status" class="text-sm text-muted-foreground tabular-nums" aria-live="polite">
      <slot name="status" :page="page" :page-count="pageCount">
        {{ t('pageOf', { page, pageCount }) }}
      </slot>
    </p>
    <PaginationNext
      data-slot="simple-pagination-next"
      data-elf-corner=""
      :aria-label="props.nextLabel ?? t('next')"
      :class="buttonVariants({ variant: 'outline', size: 'default' })"
    >
      <span class="hidden sm:inline">{{ props.nextLabel ?? t('next') }}</span>
      <ChevronRight aria-hidden="true" />
    </PaginationNext>
  </PaginationRoot>
</template>
