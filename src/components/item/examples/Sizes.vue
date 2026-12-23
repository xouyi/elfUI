<script setup lang="ts">
import { ElfItem, ElfItemContent, ElfItemTitle } from '@xouyi/elfui'

const sizes = ['default', 'sm'] as const
</script>

<template>
  <div class="flex w-full max-w-md flex-col gap-3">
    <ElfItem v-for="size in sizes" :key="size" :size="size" variant="outline">
      <ElfItemContent>
        <ElfItemTitle>Size {{ size }}</ElfItemTitle>
      </ElfItemContent>
    </ElfItem>
  </div>
</template>
