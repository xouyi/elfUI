<script setup lang="ts">
import { ElfInput, ElfInputGroup, ElfInputGroupAddon, ElfInputGroupText } from '@xouyi/elfui'
</script>

<template>
  <div class="flex w-full max-w-sm flex-col gap-3">
    <ElfInputGroup>
      <ElfInputGroupAddon>
        <ElfInputGroupText>https://</ElfInputGroupText>
      </ElfInputGroupAddon>
      <ElfInput placeholder="example" aria-label="Domain name" />
      <ElfInputGroupAddon align="end">
        <ElfInputGroupText>.com</ElfInputGroupText>
      </ElfInputGroupAddon>
    </ElfInputGroup>
    <ElfInputGroup>
      <ElfInput aria-invalid="true" model-value="12" aria-label="Amount" />
      <ElfInputGroupAddon align="end">
        <ElfInputGroupText>kg</ElfInputGroupText>
      </ElfInputGroupAddon>
    </ElfInputGroup>
  </div>
</template>
