<script setup lang="ts">
import { ElfPinInput, ElfPinInputGroup, ElfPinInputSeparator, ElfPinInputSlot } from '@xouyi/elfui'
</script>

<template>
  <ElfPinInput type="number" aria-label="Verification code">
    <ElfPinInputGroup>
      <ElfPinInputSlot v-for="index in 3" :key="index" :index="index - 1" />
    </ElfPinInputGroup>
    <ElfPinInputSeparator />
    <ElfPinInputGroup>
      <ElfPinInputSlot v-for="index in 3" :key="index" :index="index + 2" />
    </ElfPinInputGroup>
  </ElfPinInput>
</template>
