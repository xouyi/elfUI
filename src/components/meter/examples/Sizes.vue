<script setup lang="ts">
import { ElfMeter } from '@xouyi/elfui'
</script>

<template>
  <div class="grid w-full max-w-sm gap-4">
    <ElfMeter label="Small" size="sm" :value="40" />
    <ElfMeter label="Default" :value="40" />
    <ElfMeter label="Large" size="lg" :value="40" />
  </div>
</template>
