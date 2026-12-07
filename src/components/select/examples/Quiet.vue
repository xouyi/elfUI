<script setup lang="ts">
import { ElfField, ElfFieldControl, ElfSelect, ElfSelectContent, ElfSelectItem, ElfSelectTrigger, ElfSelectValue } from '@xouyi/elfui'
import { ref } from 'vue'

const alliance = ref('red')
const sort = ref('match')
</script>

<template>
  <div class="grid w-72 max-w-full gap-6">
    <ElfField label="Alliance">
      <ElfSelect v-model="alliance">
        <ElfFieldControl>
          <ElfSelectTrigger variant="underline">
            <ElfSelectValue />
          </ElfSelectTrigger>
        </ElfFieldControl>
        <ElfSelectContent>
          <ElfSelectItem value="red">
            Red
          </ElfSelectItem>
          <ElfSelectItem value="blue">
            Blue
          </ElfSelectItem>
        </ElfSelectContent>
      </ElfSelect>
    </ElfField>
    <ElfSelect v-model="sort">
      <ElfSelectTrigger variant="soft" size="sm" aria-label="Sort by" class="w-fit">
        <ElfSelectValue />
      </ElfSelectTrigger>
      <ElfSelectContent>
        <ElfSelectItem value="match">
          Match number
        </ElfSelectItem>
        <ElfSelectItem value="score">
          Score
        </ElfSelectItem>
      </ElfSelectContent>
    </ElfSelect>
  </div>
</template>
