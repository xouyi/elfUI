<script setup lang="ts">
import { ElfRankList } from '@xouyi/elfui'
import { ref } from 'vue'

const tasks = ref(['Fix the login redirect', 'Write the release notes', 'Reply to support tickets', 'Update the onboarding video'])
</script>

<template>
  <div class="w-full max-w-sm">
    <ElfRankList v-model="tasks" label="Task priority" />
  </div>
</template>
