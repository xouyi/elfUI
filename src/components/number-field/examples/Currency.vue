<script setup lang="ts">
import { ElfNumberField } from '@xouyi/elfui'
</script>

<template>
  <ElfNumberField
    :default-value="49.9"
    :min="0"
    :step="0.5"
    :format-options="{ style: 'currency', currency: 'USD' }"
    aria-label="Price"
    class="w-48"
  />
</template>
