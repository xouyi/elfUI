<script setup lang="ts">
import { ElfRankList } from '@xouyi/elfui'
import { ref } from 'vue'

const lanes = ref(['Anna', 'Mehmet', 'Chloe'])
</script>

<template>
  <div class="w-full max-w-sm">
    <ElfRankList v-model="lanes" label="Finishing order, locked" disabled />
  </div>
</template>
