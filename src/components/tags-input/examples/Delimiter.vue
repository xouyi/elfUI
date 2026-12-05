<script setup lang="ts">
import { ElfTagsInput } from '@xouyi/elfui'
import { ref } from 'vue'

const emails = ref<string[]>([])
</script>

<template>
  <div class="flex w-full max-w-sm flex-col gap-2">
    <ElfTagsInput v-model="emails" delimiter=";" placeholder="name@example.com" aria-label="Recipients" />
    <p class="text-sm text-muted-foreground">
      Type or paste addresses separated by a semicolon.
    </p>
  </div>
</template>
