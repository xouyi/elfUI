<script setup lang="ts">
import { ElfNumberField } from '@xouyi/elfui'
</script>

<template>
  <div class="flex flex-col gap-1.5">
    <ElfNumberField :default-value="50" :min="0" :max="100" :step="5" aria-label="Volume" class="w-40" />
    <p class="text-sm text-muted-foreground">
      0 to 100 in steps of 5. Values outside the range are clamped.
    </p>
  </div>
</template>
