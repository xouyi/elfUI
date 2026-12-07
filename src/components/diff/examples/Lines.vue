<script setup lang="ts">
import { ElfDiff } from '@xouyi/elfui'

const before = 'role: scout\npermissions:\n  - scout.view\n  - scout.submit\n'
const after = 'role: scout\npermissions:\n  - scout.view\n  - scout.submit\n  - scout.export\n'
</script>

<template>
  <ElfDiff granularity="line" :before="before" :after="after" class="w-80 max-w-full" />
</template>
