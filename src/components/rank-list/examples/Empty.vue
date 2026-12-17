<script setup lang="ts">
import { ElfRankList } from '@xouyi/elfui'
import { ref } from 'vue'

const wishes = ref<string[]>([])
</script>

<template>
  <div class="w-full max-w-sm">
    <ElfRankList v-model="wishes" label="Wish list">
      <template #empty>
        Your wish list is empty. Add something to start ranking.
      </template>
    </ElfRankList>
  </div>
</template>
