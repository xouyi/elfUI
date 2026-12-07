<script setup lang="ts">
import { ElfMeter } from '@xouyi/elfui'
</script>

<template>
  <div class="w-full max-w-sm">
    <ElfMeter
      label="Battery voltage"
      :value="12.4"
      :min="10"
      :max="15"
      :low="11.8"
      :high="13.2"
      :optimum="12.6"
      value-text="12.4 V of 15 V"
      show-value
    />
  </div>
</template>
