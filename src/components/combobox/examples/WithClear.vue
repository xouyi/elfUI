<script setup lang="ts">
import { ElfCombobox, ElfComboboxAnchor, ElfComboboxCancel, ElfComboboxEmpty, ElfComboboxInput, ElfComboboxItem, ElfComboboxItemIndicator, ElfComboboxList, ElfComboboxTrigger } from '@xouyi/elfui'
import { ref } from 'vue'

const events = ['Spring Shorts', 'Harbour Documentary Week', 'Midnight Cinema', 'Autumn Animation']
const event = ref('Midnight Cinema')
</script>

<template>
  <div class="w-full max-w-xs">
    <ElfCombobox v-model="event">
      <ElfComboboxAnchor>
        <ElfComboboxInput aria-label="Festival" placeholder="Pick a festival" />
        <ElfComboboxCancel v-if="event" />
        <ElfComboboxTrigger />
      </ElfComboboxAnchor>
      <ElfComboboxList>
        <ElfComboboxEmpty />
        <ElfComboboxItem v-for="name in events" :key="name" :value="name">
          {{ name }}
          <ElfComboboxItemIndicator />
        </ElfComboboxItem>
      </ElfComboboxList>
    </ElfCombobox>
  </div>
</template>
