<script setup lang="ts">
import { Minus, Plus } from '@lucide/vue'
import { ElfButton, ElfButtonGroup } from '@xouyi/elfui'
</script>

<template>
  <ElfButtonGroup orientation="vertical" aria-label="Map zoom">
    <ElfButton variant="outline" size="icon" aria-label="Zoom in">
      <Plus />
    </ElfButton>
    <ElfButton variant="outline" size="icon" aria-label="Zoom out">
      <Minus />
    </ElfButton>
  </ElfButtonGroup>
</template>
