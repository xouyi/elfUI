<script setup lang="ts">
import { ElfMeter } from '@xouyi/elfui'
</script>

<template>
  <div class="flex items-end gap-6">
    <ElfMeter label="Fuel" orientation="vertical" :value="22" :low="25" :high="90" :optimum="100" value-text="22% left" />
    <ElfMeter label="Coolant" orientation="vertical" size="lg" :value="64" :low="25" :high="90" :optimum="100" value-text="64% left" />
  </div>
</template>
