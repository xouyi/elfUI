<script setup lang="ts">
import { ElfCodeBlock } from '@xouyi/elfui'

const code = `const alliance = 'blue'
console.log(\`Playing as \${alliance}\`)`
</script>

<template>
  <div class="relative isolate w-full max-w-xl overflow-hidden rounded-xl p-6">
    <div aria-hidden="true" class="absolute inset-0 -z-10 bg-linear-to-br from-primary via-accent to-success" />
    <div aria-hidden="true" class="absolute -top-8 -left-8 -z-10 size-40 rounded-full bg-warning opacity-80 blur-2xl" />
    <div aria-hidden="true" class="absolute -right-6 -bottom-10 -z-10 size-44 rounded-full bg-destructive opacity-70 blur-2xl" />
    <ElfCodeBlock glass :code="code" lang="ts" filename="match.ts" />
  </div>
</template>
