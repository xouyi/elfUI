<script setup lang="ts">
import { ElfCombobox, ElfComboboxAnchor, ElfComboboxEmpty, ElfComboboxInput, ElfComboboxItem, ElfComboboxItemIndicator, ElfComboboxList, ElfComboboxTrigger } from '@xouyi/elfui'
import { ref } from 'vue'

const locked = ref('Programming')
const open = ref('')
</script>

<template>
  <div class="grid w-full max-w-xs gap-4">
    <ElfCombobox v-model="locked" disabled>
      <ElfComboboxAnchor>
        <ElfComboboxInput aria-label="Locked role" />
        <ElfComboboxTrigger />
      </ElfComboboxAnchor>
      <ElfComboboxList>
        <ElfComboboxItem value="Programming">
          Programming
        </ElfComboboxItem>
      </ElfComboboxList>
    </ElfCombobox>
    <ElfCombobox v-model="open">
      <ElfComboboxAnchor>
        <ElfComboboxInput aria-label="Role with a disabled option" placeholder="Pick a role" />
        <ElfComboboxTrigger />
      </ElfComboboxAnchor>
      <ElfComboboxList>
        <ElfComboboxEmpty />
        <ElfComboboxItem value="Programming">
          Programming
          <ElfComboboxItemIndicator />
        </ElfComboboxItem>
        <ElfComboboxItem value="Mechanical" disabled>
          Mechanical (full)
          <ElfComboboxItemIndicator />
        </ElfComboboxItem>
        <ElfComboboxItem value="Electrical">
          Electrical
          <ElfComboboxItemIndicator />
        </ElfComboboxItem>
      </ElfComboboxList>
    </ElfCombobox>
  </div>
</template>
