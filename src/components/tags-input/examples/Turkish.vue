<script setup lang="ts">
import { ElfConfigProvider, ElfTagsInput } from '@xouyi/elfui'
</script>

<template>
  <ElfConfigProvider locale="tr">
    <ElfTagsInput :default-value="['Robotik', 'Yazılım']" clearable aria-label="Etiketler" class="max-w-sm" />
  </ElfConfigProvider>
</template>
