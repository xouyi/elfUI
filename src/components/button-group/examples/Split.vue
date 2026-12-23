<script setup lang="ts">
import { Plus } from '@lucide/vue'
import { ElfButton, ElfButtonGroup, ElfButtonGroupSeparator } from '@xouyi/elfui'
</script>

<template>
  <ElfButtonGroup aria-label="New loaf">
    <ElfButton variant="secondary">
      Add loaf
    </ElfButton>
    <ElfButtonGroupSeparator />
    <ElfButton variant="secondary" size="icon" aria-label="Add from a recipe">
      <Plus />
    </ElfButton>
  </ElfButtonGroup>
</template>
