<script setup lang="ts">
import { ElfField, ElfFieldControl, ElfSelect, ElfSelectContent, ElfSelectItem, ElfSelectTrigger, ElfSelectValue } from '@xouyi/elfui'
import { ref } from 'vue'

const branch = ref('central')
const sort = ref('title')
</script>

<template>
  <div class="grid w-72 max-w-full gap-6">
    <ElfField label="Branch">
      <ElfSelect v-model="branch">
        <ElfFieldControl>
          <ElfSelectTrigger variant="underline">
            <ElfSelectValue />
          </ElfSelectTrigger>
        </ElfFieldControl>
        <ElfSelectContent>
          <ElfSelectItem value="central">
            Central
          </ElfSelectItem>
          <ElfSelectItem value="riverside">
            Riverside
          </ElfSelectItem>
        </ElfSelectContent>
      </ElfSelect>
    </ElfField>
    <ElfSelect v-model="sort">
      <ElfSelectTrigger variant="soft" size="sm" aria-label="Sort by" class="w-fit">
        <ElfSelectValue />
      </ElfSelectTrigger>
      <ElfSelectContent>
        <ElfSelectItem value="title">
          Title
        </ElfSelectItem>
        <ElfSelectItem value="year">
          Year published
        </ElfSelectItem>
      </ElfSelectContent>
    </ElfSelect>
  </div>
</template>
