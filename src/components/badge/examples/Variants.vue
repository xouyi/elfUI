<script setup lang="ts">
import { ElfBadge } from '@xouyi/elfui'

const variants = ['default', 'secondary', 'outline', 'destructive', 'success', 'warning', 'info'] as const
</script>

<template>
  <div class="flex flex-wrap gap-2">
    <ElfBadge v-for="variant in variants" :key="variant" :variant="variant">
      {{ variant }}
    </ElfBadge>
  </div>
</template>
