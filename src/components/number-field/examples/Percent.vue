<script setup lang="ts">
import { ElfNumberField } from '@xouyi/elfui'
</script>

<template>
  <ElfNumberField
    :default-value="0.25"
    :min="0"
    :max="1"
    :step="0.05"
    :format-options="{ style: 'percent' }"
    aria-label="Discount"
    class="w-40"
  />
</template>
