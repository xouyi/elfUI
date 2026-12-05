<script setup lang="ts">
import type { BreadcrumbProps } from './index'
import { useElfLocale } from '../../composables/use-elf-locale'
import { cn } from '../../lib/utils'

const props = defineProps<BreadcrumbProps>()
const { t } = useElfLocale()
</script>

<template>
  <nav
    data-slot="breadcrumb"
    :aria-label="props.ariaLabel ?? t('breadcrumb')"
    :class="cn(props.class)"
  >
    <slot />
  </nav>
</template>
