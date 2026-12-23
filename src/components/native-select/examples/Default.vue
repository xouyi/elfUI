<script setup lang="ts">
import { ElfNativeSelect, ElfNativeSelectOption } from '@xouyi/elfui'
import { ref } from 'vue'

const bread = ref('')
</script>

<template>
  <ElfNativeSelect v-model="bread" aria-label="Bread" class="w-56">
    <ElfNativeSelectOption value="">
      Choose a bread
    </ElfNativeSelectOption>
    <ElfNativeSelectOption value="rye">
      Rye
    </ElfNativeSelectOption>
    <ElfNativeSelectOption value="sourdough">
      Sourdough
    </ElfNativeSelectOption>
    <ElfNativeSelectOption value="baguette">
      Baguette
    </ElfNativeSelectOption>
  </ElfNativeSelect>
</template>
