<script setup lang="ts">
import { ElfCombobox, ElfComboboxAnchor, ElfComboboxEmpty, ElfComboboxGroup, ElfComboboxInput, ElfComboboxItem, ElfComboboxItemIndicator, ElfComboboxLabel, ElfComboboxList, ElfComboboxSeparator, ElfComboboxTrigger } from '@xouyi/elfui'
import { ref } from 'vue'

const subteam = ref('')
</script>

<template>
  <div class="w-full max-w-xs">
    <ElfCombobox v-model="subteam">
      <ElfComboboxAnchor>
        <ElfComboboxInput aria-label="Subteam" placeholder="Choose a subteam" />
        <ElfComboboxTrigger />
      </ElfComboboxAnchor>
      <ElfComboboxList>
        <ElfComboboxEmpty />
        <ElfComboboxGroup>
          <ElfComboboxLabel>Build</ElfComboboxLabel>
          <ElfComboboxItem value="Mechanical">
            Mechanical
            <ElfComboboxItemIndicator />
          </ElfComboboxItem>
          <ElfComboboxItem value="Electrical">
            Electrical
            <ElfComboboxItemIndicator />
          </ElfComboboxItem>
          <ElfComboboxItem value="Software">
            Software
            <ElfComboboxItemIndicator />
          </ElfComboboxItem>
        </ElfComboboxGroup>
        <ElfComboboxSeparator />
        <ElfComboboxGroup>
          <ElfComboboxLabel>Business</ElfComboboxLabel>
          <ElfComboboxItem value="Outreach">
            Outreach
            <ElfComboboxItemIndicator />
          </ElfComboboxItem>
          <ElfComboboxItem value="Design">
            Design
            <ElfComboboxItemIndicator />
          </ElfComboboxItem>
        </ElfComboboxGroup>
      </ElfComboboxList>
    </ElfCombobox>
  </div>
</template>
