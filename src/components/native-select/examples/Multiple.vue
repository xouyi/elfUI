<script setup lang="ts">
import { ElfField, ElfFieldControl, ElfNativeSelect, ElfNativeSelectOption } from '@xouyi/elfui'
import { ref } from 'vue'

const days = ref([2, 6])
const names = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']
</script>

<template>
  <ElfField
    label="Delivery days"
    :description="`${days.length} chosen. Hold Ctrl or Command to pick more than one.`"
    class="max-w-xs"
  >
    <ElfFieldControl>
      <ElfNativeSelect v-model="days" multiple :rows="6">
        <ElfNativeSelectOption v-for="(name, index) in names" :key="name" :value="index + 1">
          {{ name }}
        </ElfNativeSelectOption>
      </ElfNativeSelect>
    </ElfFieldControl>
  </ElfField>
</template>
