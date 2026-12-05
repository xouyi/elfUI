<script setup lang="ts">
import { ElfTagsInput } from '@xouyi/elfui'
import { ref } from 'vue'

const tags = ref(['Design', 'Code'])
const rejected = ref('')
</script>

<template>
  <div class="flex w-full max-w-sm flex-col gap-2">
    <ElfTagsInput v-model="tags" :max="3" clearable aria-label="Topics" @invalid="rejected = $event" />
    <p class="text-sm text-muted-foreground">
      Up to 3 topics, no duplicates.
      <span v-if="rejected" data-testid="rejected">Rejected: {{ rejected }}</span>
    </p>
  </div>
</template>
