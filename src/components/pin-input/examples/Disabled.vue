<script setup lang="ts">
import { ElfPinInput } from '@xouyi/elfui'
</script>

<template>
  <ElfPinInput disabled :default-value="[1, 2, 3, 4]" :length="6" type="number" aria-label="Verification code" />
</template>
