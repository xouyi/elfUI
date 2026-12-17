<script setup lang="ts">
import { ElfButton, ElfField, ElfFieldControl, ElfInput, ElfSelect, ElfSelectContent, ElfSelectItem, ElfSelectTrigger, ElfSelectValue, ElfTextarea } from '@xouyi/elfui'
import { ref } from 'vue'

const group = ref('')
</script>

<template>
  <!-- Two columns from 640px, one below. Wide fields span both columns with sm:col-span-2. -->
  <form class="grid w-full max-w-2xl gap-5 sm:grid-cols-2" @submit.prevent>
    <ElfField label="Part name">
      <ElfFieldControl>
        <ElfInput placeholder="Brake pad set" />
      </ElfFieldControl>
    </ElfField>
    <ElfField label="Part number">
      <ElfFieldControl>
        <ElfInput placeholder="BK-1042" />
      </ElfFieldControl>
    </ElfField>
    <ElfField label="Group">
      <ElfSelect v-model="group">
        <ElfFieldControl>
          <ElfSelectTrigger>
            <ElfSelectValue placeholder="Select a group" />
          </ElfSelectTrigger>
        </ElfFieldControl>
        <ElfSelectContent>
          <ElfSelectItem value="brakes">
            Brakes
          </ElfSelectItem>
          <ElfSelectItem value="gears">
            Gears
          </ElfSelectItem>
          <ElfSelectItem value="wheels">
            Wheels
          </ElfSelectItem>
        </ElfSelectContent>
      </ElfSelect>
    </ElfField>
    <ElfField label="Quantity">
      <ElfFieldControl>
        <ElfInput type="number" min="0" placeholder="4" />
      </ElfFieldControl>
    </ElfField>
    <ElfField label="Notes" description="Visible to every staff member." class="sm:col-span-2">
      <ElfFieldControl>
        <ElfTextarea />
      </ElfFieldControl>
    </ElfField>
    <div class="flex flex-col-reverse gap-2 sm:col-span-2 sm:flex-row sm:justify-end">
      <ElfButton type="button" variant="outline">
        Cancel
      </ElfButton>
      <ElfButton type="submit">
        Save part
      </ElfButton>
    </div>
  </form>
</template>
