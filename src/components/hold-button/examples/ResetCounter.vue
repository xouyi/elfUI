<script setup lang="ts">
import { ElfHoldButton, ElfTally } from '@xouyi/elfui'
import { ref } from 'vue'

const visitors = ref(18)
</script>

<template>
  <div class="grid w-full max-w-sm gap-4">
    <ElfTally v-model="visitors" label="Visitors today" />
    <ElfHoldButton
      variant="subtle"
      label="Hold to reset the count"
      holding-label="Resetting"
      :disabled="visitors === 0"
      @confirm="visitors = 0"
    />
  </div>
</template>
