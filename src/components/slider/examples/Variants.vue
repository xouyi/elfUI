<script setup lang="ts">
import { ElfSlider } from '@xouyi/elfui'
</script>

<template>
  <div class="grid w-80 max-w-full gap-6">
    <ElfSlider :default-value="[40]" aria-label="Default" />
    <ElfSlider variant="success" :default-value="[55]" aria-label="Battery charge" />
    <ElfSlider variant="warning" :default-value="[75]" aria-label="Motor temperature" />
    <ElfSlider variant="destructive" :default-value="[90]" aria-label="Current draw" />
  </div>
</template>
