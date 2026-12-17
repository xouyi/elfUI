<script setup lang="ts">
import { ElfTally } from '@xouyi/elfui'
</script>

<template>
  <ElfTally label="Count locked" :default-value="40" :history="5" disabled />
</template>
