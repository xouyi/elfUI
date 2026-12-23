<script setup lang="ts">
import { ElfNativeSelect, ElfNativeSelectOption } from '@xouyi/elfui'

const variants = ['underline', 'soft'] as const
</script>

<template>
  <div class="flex w-56 flex-col gap-4">
    <ElfNativeSelect v-for="variant in variants" :key="variant" :variant="variant" :aria-label="`Sort loans, ${variant}`">
      <ElfNativeSelectOption value="due">
        Due date
      </ElfNativeSelectOption>
      <ElfNativeSelectOption value="title">
        Title
      </ElfNativeSelectOption>
    </ElfNativeSelect>
  </div>
</template>
