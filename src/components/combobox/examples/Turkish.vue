<script setup lang="ts">
import { ElfCombobox, ElfComboboxAnchor, ElfComboboxCancel, ElfComboboxEmpty, ElfComboboxInput, ElfComboboxItem, ElfComboboxItemIndicator, ElfComboboxList, ElfComboboxTrigger, ElfConfigProvider } from '@xouyi/elfui'
import { ref } from 'vue'

const members = ['Ada Yılmaz', 'Deniz Kaya', 'Elif Demir', 'Mert Aydın', 'Selin Arslan']
const member = ref('Elif Demir')
</script>

<template>
  <ElfConfigProvider locale="tr">
    <div class="w-full max-w-xs">
      <ElfCombobox v-model="member">
        <ElfComboboxAnchor>
          <ElfComboboxInput aria-label="Takım üyesi" />
          <ElfComboboxCancel v-if="member" />
          <ElfComboboxTrigger />
        </ElfComboboxAnchor>
        <ElfComboboxList>
          <ElfComboboxEmpty />
          <ElfComboboxItem v-for="name in members" :key="name" :value="name">
            {{ name }}
            <ElfComboboxItemIndicator />
          </ElfComboboxItem>
        </ElfComboboxList>
      </ElfCombobox>
    </div>
  </ElfConfigProvider>
</template>
