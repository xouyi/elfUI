<script setup lang="ts">
import { ElfCodeBlock } from '@xouyi/elfui'

const code = `curl -X POST https://hq.example.com/api/v1/notifications -H "Authorization: Bearer $TOKEN" -H "Content-Type: application/json" -d '{"title":"Your parcel arrives in 10 minutes"}'`
</script>

<template>
  <ElfCodeBlock class="w-full max-w-xl" :code="code" lang="bash" wrap />
</template>
