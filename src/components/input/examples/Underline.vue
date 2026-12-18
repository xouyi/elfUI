<script setup lang="ts">
import { ElfField, ElfFieldControl, ElfInput } from '@xouyi/elfui'
import { ref } from 'vue'

const locker = ref('1042')
const email = ref('sam@')
</script>

<template>
  <div class="grid w-72 max-w-full gap-6">
    <ElfField label="Locker number">
      <ElfFieldControl>
        <ElfInput v-model="locker" variant="underline" inputmode="numeric" />
      </ElfFieldControl>
    </ElfField>
    <ElfField label="Email" error="Enter a full address, for example name@example.com.">
      <ElfFieldControl>
        <ElfInput v-model="email" variant="underline" type="email" />
      </ElfFieldControl>
    </ElfField>
  </div>
</template>
