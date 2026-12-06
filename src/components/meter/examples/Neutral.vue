<script setup lang="ts">
import { ElfMeter } from '@xouyi/elfui'
</script>

<template>
  <div class="w-full max-w-sm">
    <ElfMeter label="Tank pressure" :value="62" :max="120" value-text="62 of 120 psi" show-value />
    <p class="mt-2 text-xs text-muted-foreground">
      No low, high or optimum is set, so the meter reports the value and makes no judgement.
    </p>
  </div>
</template>
