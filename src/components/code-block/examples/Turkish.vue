<script setup lang="ts">
import { ElfCodeBlock, ElfConfigProvider } from '@xouyi/elfui'

const code = `bun add @xouyi/elfui
bun run dev`
</script>

<template>
  <ElfConfigProvider locale="tr">
    <ElfCodeBlock class="w-full max-w-xl" :code="code" lang="bash" filename="Terminal" />
  </ElfConfigProvider>
</template>
