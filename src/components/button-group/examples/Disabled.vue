<script setup lang="ts">
import { ElfButton, ElfButtonGroup } from '@xouyi/elfui'
</script>

<template>
  <ElfButtonGroup aria-label="History">
    <ElfButton variant="outline" disabled>
      Undo
    </ElfButton>
    <ElfButton variant="outline">
      Redo
    </ElfButton>
  </ElfButtonGroup>
</template>
