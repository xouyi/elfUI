<script setup lang="ts">
import { ElfButton, ElfItem, ElfItemActions, ElfItemContent, ElfItemDescription, ElfItemTitle } from '@xouyi/elfui'
</script>

<template>
  <ElfItem variant="outline" class="max-w-md">
    <ElfItemContent>
      <ElfItemTitle>Evening pickup</ElfItemTitle>
      <ElfItemDescription>Not offered on public holidays.</ElfItemDescription>
    </ElfItemContent>
    <ElfItemActions>
      <ElfButton variant="outline" size="sm" disabled>
        Choose
      </ElfButton>
    </ElfItemActions>
  </ElfItem>
</template>
