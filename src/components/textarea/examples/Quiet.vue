<script setup lang="ts">
import { ElfField, ElfFieldControl, ElfTextarea } from '@xouyi/elfui'
</script>

<template>
  <div class="grid w-72 max-w-full gap-6">
    <ElfField label="Match notes" description="What the drive team should know before the next match.">
      <ElfFieldControl>
        <ElfTextarea variant="underline" auto-resize />
      </ElfFieldControl>
    </ElfField>
    <ElfTextarea variant="soft" aria-label="Reply to the thread" placeholder="Write a reply" :rows="2" />
  </div>
</template>
