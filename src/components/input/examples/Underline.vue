<script setup lang="ts">
import { ElfField, ElfFieldControl, ElfInput } from '@xouyi/elfui'
import { ref } from 'vue'

const team = ref('10202')
const email = ref('scout@')
</script>

<template>
  <div class="grid w-72 max-w-full gap-6">
    <ElfField label="Team number">
      <ElfFieldControl>
        <ElfInput v-model="team" variant="underline" inputmode="numeric" />
      </ElfFieldControl>
    </ElfField>
    <ElfField label="Email" error="Enter a full address, for example name@example.com.">
      <ElfFieldControl>
        <ElfInput v-model="email" variant="underline" type="email" />
      </ElfFieldControl>
    </ElfField>
  </div>
</template>
