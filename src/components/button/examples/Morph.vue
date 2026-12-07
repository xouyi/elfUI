<script setup lang="ts">
import { ElfButton } from '@xouyi/elfui'
</script>

<template>
  <div class="flex flex-wrap items-center gap-3">
    <ElfButton morph>
      Submit match
    </ElfButton>
    <ElfButton morph variant="outline">
      Save draft
    </ElfButton>
    <ElfButton morph variant="subtle">
      Discard
    </ElfButton>
  </div>
</template>
