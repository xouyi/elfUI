<script setup lang="ts">
import { ElfNativeSelect, ElfNativeSelectOptGroup, ElfNativeSelectOption } from '@xouyi/elfui'
</script>

<template>
  <ElfNativeSelect aria-label="Shelf" class="w-56" default-value="poetry">
    <ElfNativeSelectOptGroup label="Fiction">
      <ElfNativeSelectOption value="novels">
        Novels
      </ElfNativeSelectOption>
      <ElfNativeSelectOption value="poetry">
        Poetry
      </ElfNativeSelectOption>
    </ElfNativeSelectOptGroup>
    <ElfNativeSelectOptGroup label="Non-fiction">
      <ElfNativeSelectOption value="history">
        History
      </ElfNativeSelectOption>
      <ElfNativeSelectOption value="travel">
        Travel
      </ElfNativeSelectOption>
    </ElfNativeSelectOptGroup>
  </ElfNativeSelect>
</template>
