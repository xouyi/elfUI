<script setup lang="ts">
import { ElfButton, ElfButtonGroup } from '@xouyi/elfui'

const sizes = ['sm', 'default', 'lg'] as const
</script>

<template>
  <div class="flex flex-col items-start gap-3">
    <ElfButtonGroup v-for="size in sizes" :key="size" :aria-label="`Calendar view, ${size}`">
      <ElfButton variant="outline" :size="size">
        Day
      </ElfButton>
      <ElfButton variant="outline" :size="size">
        Week
      </ElfButton>
      <ElfButton variant="outline" :size="size">
        Month
      </ElfButton>
    </ElfButtonGroup>
  </div>
</template>
