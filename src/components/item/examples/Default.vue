<script setup lang="ts">
import { ElfButton, ElfItem, ElfItemActions, ElfItemContent, ElfItemDescription, ElfItemTitle } from '@xouyi/elfui'
</script>

<template>
  <ElfItem variant="outline" class="max-w-md">
    <ElfItemContent>
      <ElfItemTitle>Sourdough, large</ElfItemTitle>
      <ElfItemDescription>Ready for pickup on Friday morning.</ElfItemDescription>
    </ElfItemContent>
    <ElfItemActions>
      <ElfButton variant="outline" size="sm">
        Change
      </ElfButton>
    </ElfItemActions>
  </ElfItem>
</template>
