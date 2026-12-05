<script setup lang="ts">
import { ElfButton, ElfCodeBlock } from '@xouyi/elfui'
import { ref } from 'vue'

const code = `bun add @xouyi/elfui
bun add -d shiki`
const copies = ref(0)
</script>

<template>
  <div class="flex w-full max-w-xl flex-col gap-2">
    <ElfCodeBlock :code="code" lang="bash" filename="Terminal" @copy="copies++">
      <template #actions>
        <ElfButton variant="ghost" size="sm" class="h-7">
          Run
        </ElfButton>
      </template>
    </ElfCodeBlock>
    <p class="text-sm text-muted-foreground">
      Copied {{ copies }} times.
    </p>
  </div>
</template>
