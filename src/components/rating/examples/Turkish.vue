<script setup lang="ts">
import { ElfConfigProvider, ElfRating } from '@xouyi/elfui'
</script>

<template>
  <ElfConfigProvider locale="tr">
    <div class="grid gap-3">
      <ElfRating :default-value="4" allow-half />
      <ElfRating :model-value="3.5" readonly size="sm" />
    </div>
  </ElfConfigProvider>
</template>
