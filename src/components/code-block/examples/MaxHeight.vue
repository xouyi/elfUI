<script setup lang="ts">
import { ElfCodeBlock } from '@xouyi/elfui'

const code = Array.from({ length: 30 }, (_, i) => `const step${i + 1} = ${i + 1}`).join('\n')
</script>

<template>
  <ElfCodeBlock class="w-full max-w-xl" :code="code" lang="ts" filename="steps.ts" line-numbers max-height="12rem" />
</template>
