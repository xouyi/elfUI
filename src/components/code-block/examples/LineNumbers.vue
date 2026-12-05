<script setup lang="ts">
import { ElfCodeBlock } from '@xouyi/elfui'

const code = `export function clamp(value: number, min: number, max: number) {
  return Math.min(Math.max(value, min), max)
}

console.log(clamp(12, 0, 10))`
</script>

<template>
  <ElfCodeBlock class="w-full max-w-xl" :code="code" lang="ts" line-numbers />
</template>
