<script setup lang="ts">
import { ElfDiff } from '@xouyi/elfui'

const before = 'role: editor\npermissions:\n  - articles.view\n  - articles.submit\n'
const after = 'role: editor\npermissions:\n  - articles.view\n  - articles.submit\n  - articles.export\n'
</script>

<template>
  <ElfDiff granularity="line" :before="before" :after="after" class="w-80 max-w-full" />
</template>
