<script setup lang="ts">
import { ElfSlider } from '@xouyi/elfui'
</script>

<template>
  <div class="grid w-80 max-w-full gap-6">
    <ElfSlider :default-value="[40]" aria-label="Default" />
    <ElfSlider variant="success" :default-value="[55]" aria-label="Phone charge" />
    <ElfSlider variant="warning" :default-value="[75]" aria-label="Oven temperature" />
    <ElfSlider variant="destructive" :default-value="[90]" aria-label="Power draw" />
  </div>
</template>
