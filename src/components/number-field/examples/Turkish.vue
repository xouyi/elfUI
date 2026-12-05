<script setup lang="ts">
import { ElfConfigProvider, ElfNumberField } from '@xouyi/elfui'
</script>

<template>
  <ElfConfigProvider locale="tr">
    <div class="flex flex-col gap-3">
      <ElfNumberField
        :default-value="1249.9"
        :min="0"
        :step="10"
        :format-options="{ style: 'currency', currency: 'TRY' }"
        aria-label="Fiyat"
        class="w-48"
      />
      <ElfNumberField :default-value="1234.5" :format-options="{ maximumFractionDigits: 2 }" aria-label="Miktar" class="w-48" />
    </div>
  </ElfConfigProvider>
</template>
