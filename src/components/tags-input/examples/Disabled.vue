<script setup lang="ts">
import { ElfTagsInput } from '@xouyi/elfui'
</script>

<template>
  <ElfTagsInput disabled :default-value="['Archived', 'Read only']" aria-label="Labels" class="max-w-sm" />
</template>
