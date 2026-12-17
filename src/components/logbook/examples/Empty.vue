<script setup lang="ts">
import { ElfLogbook } from '@xouyi/elfui'
import { ref } from 'vue'

// No entries yet: the empty state says what to do, and the composer stays available.
const draft = ref('')
</script>

<template>
  <div class="w-full max-w-xl">
    <ElfLogbook v-model:draft="draft" :entries="[]" label="Field notes" />
  </div>
</template>
