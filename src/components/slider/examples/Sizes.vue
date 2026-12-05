<script setup lang="ts">
import { ElfSlider } from '@xouyi/elfui'
</script>

<template>
  <div class="grid w-80 max-w-full gap-6">
    <ElfSlider size="sm" :default-value="[30]" aria-label="Small slider" />
    <ElfSlider :default-value="[50]" aria-label="Default slider" />
    <ElfSlider size="lg" :default-value="[70]" aria-label="Large slider" />
  </div>
</template>
