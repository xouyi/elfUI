<script setup lang="ts">
import { ElfPinInput } from '@xouyi/elfui'
import { ref } from 'vue'

const code = ref<Array<string | number>>([])
const done = ref('')
</script>

<template>
  <div class="flex flex-col gap-2">
    <ElfPinInput v-model="code" type="number" otp aria-label="Verification code" @complete="done = $event.join('')" />
    <p class="text-sm text-muted-foreground">
      Enter the 6-digit code. Paste works too.
      <span v-if="done" data-testid="complete">Code: {{ done }}</span>
    </p>
  </div>
</template>
