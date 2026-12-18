<script setup lang="ts">
import { ElfLabel, ElfSelect, ElfSelectContent, ElfSelectItem, ElfSelectTrigger, ElfSelectValue } from '@xouyi/elfui'
import { ref } from 'vue'

const studio = ref('')
</script>

<template>
  <div class="grid w-64 gap-2">
    <ElfLabel for="select-studio">
      Studio
    </ElfLabel>
    <ElfSelect v-model="studio">
      <ElfSelectTrigger id="select-studio">
        <ElfSelectValue placeholder="Choose a studio" />
      </ElfSelectTrigger>
      <ElfSelectContent>
        <ElfSelectItem value="pottery">
          Pottery
        </ElfSelectItem>
        <ElfSelectItem value="printmaking">
          Printmaking
        </ElfSelectItem>
        <ElfSelectItem value="weaving">
          Weaving
        </ElfSelectItem>
        <ElfSelectItem value="shop">
          Shop and events
        </ElfSelectItem>
      </ElfSelectContent>
    </ElfSelect>
  </div>
</template>
