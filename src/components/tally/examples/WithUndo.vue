<script setup lang="ts">
import { ElfTally } from '@xouyi/elfui'
</script>

<template>
  <ElfTally label="Boxes on the shelf" :default-value="24" :history="10" haptics />
</template>
