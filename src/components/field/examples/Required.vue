<script setup lang="ts">
import { ElfField, ElfFieldControl, ElfInput } from '@xouyi/elfui'
</script>

<template>
  <ElfField label="Room number" description="The room you are booking." required class="w-80">
    <ElfFieldControl>
      <ElfInput inputmode="numeric" model-value="204" />
    </ElfFieldControl>
  </ElfField>
</template>
