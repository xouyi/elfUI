<script setup lang="ts">
import { ElfTagsInput } from '@xouyi/elfui'
import { ref } from 'vue'

const tags = ref(['Vue', 'Tailwind'])
</script>

<template>
  <div class="flex w-full max-w-sm flex-col gap-2">
    <ElfTagsInput v-model="tags" aria-label="Skills" />
    <p class="text-sm text-muted-foreground">
      Press Enter or type a comma to add a tag. Backspace removes the last one.
    </p>
  </div>
</template>
