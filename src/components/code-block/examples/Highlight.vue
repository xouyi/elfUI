<script setup lang="ts">
import { ElfCodeBlock } from '@xouyi/elfui'

const code = `const climate = new Greenhouse({
  zones: 4,
  maxTemp: 28,
  sensor: 'dht22',
})

climate.setTarget(21)
climate.enable()`
</script>

<template>
  <ElfCodeBlock class="w-full max-w-xl" :code="code" lang="ts" filename="greenhouse.ts" line-numbers :highlight-lines="[2, '4-6']" />
</template>
