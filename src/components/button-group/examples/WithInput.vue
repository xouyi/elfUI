<script setup lang="ts">
import { ElfButton, ElfButtonGroup, ElfButtonGroupText, ElfInput, ElfNativeSelect, ElfNativeSelectOption } from '@xouyi/elfui'
</script>

<template>
  <div class="flex w-full max-w-sm flex-col gap-3">
    <ElfButtonGroup aria-label="Search the catalogue" class="w-full">
      <ElfInput aria-label="Title or author" placeholder="Title or author" />
      <ElfButton variant="outline">
        Search
      </ElfButton>
    </ElfButtonGroup>
    <ElfButtonGroup aria-label="Flour weight" class="w-full">
      <ElfButtonGroupText>Flour</ElfButtonGroupText>
      <ElfInput aria-label="Flour weight" type="number" placeholder="500" />
      <ElfNativeSelect aria-label="Unit">
        <ElfNativeSelectOption value="g">
          g
        </ElfNativeSelectOption>
        <ElfNativeSelectOption value="kg">
          kg
        </ElfNativeSelectOption>
      </ElfNativeSelect>
    </ElfButtonGroup>
  </div>
</template>
