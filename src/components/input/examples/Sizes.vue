<script setup lang="ts">
import { ElfInput } from '@xouyi/elfui'
</script>

<template>
  <div class="flex w-72 max-w-full flex-col gap-3">
    <ElfInput size="sm" aria-label="Small" placeholder="sm, 32px" />
    <ElfInput aria-label="Default" placeholder="default, 36px" />
    <ElfInput size="lg" aria-label="Large" placeholder="lg, 40px" />
  </div>
</template>
