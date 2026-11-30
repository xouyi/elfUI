<script setup lang="ts">
import { ElfSlider } from '@xouyi/elfui'
</script>

<template>
  <div class="grid w-80 max-w-full gap-6">
    <ElfSlider disabled :default-value="[40]" aria-label="Locked volume" />
    <ElfSlider disabled :default-value="[20, 70]" :thumb-labels="['Locked minimum', 'Locked maximum']" />
  </div>
</template>
