<script setup lang="ts">
import { ElfTally } from '@xouyi/elfui'
</script>

<template>
  <ElfTally label="Seats taken (max 8)" :min="0" :max="8" :default-value="6" :step="2" />
</template>
