<script setup lang="ts">
import { ElfCombobox, ElfComboboxAnchor, ElfComboboxCancel, ElfComboboxEmpty, ElfComboboxInput, ElfComboboxItem, ElfComboboxItemIndicator, ElfComboboxList, ElfComboboxTrigger } from '@xouyi/elfui'
import { ref } from 'vue'

const events = ['Istanbul Regional', 'Bosphorus District', 'Marmara Event', 'Aegean Cup']
const event = ref('Marmara Event')
</script>

<template>
  <div class="w-full max-w-xs">
    <ElfCombobox v-model="event">
      <ElfComboboxAnchor>
        <ElfComboboxInput aria-label="Event" placeholder="Pick an event" />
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
