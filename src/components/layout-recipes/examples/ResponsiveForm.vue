<script setup lang="ts">
import { ElfButton, ElfField, ElfFieldControl, ElfInput, ElfSelect, ElfSelectContent, ElfSelectItem, ElfSelectTrigger, ElfSelectValue, ElfTextarea } from '@xouyi/elfui'
import { ref } from 'vue'

const subsystem = ref('')
</script>

<template>
  <!-- Two columns from 640px, one below. Wide fields span both columns with sm:col-span-2. -->
  <form class="grid w-full max-w-2xl gap-5 sm:grid-cols-2" @submit.prevent>
    <ElfField label="Part name">
      <ElfFieldControl>
        <ElfInput placeholder="Swerve module" />
      </ElfFieldControl>
    </ElfField>
    <ElfField label="Part number">
      <ElfFieldControl>
        <ElfInput placeholder="NV-1042" />
      </ElfFieldControl>
    </ElfField>
    <ElfField label="Subsystem">
      <ElfSelect v-model="subsystem">
        <ElfFieldControl>
          <ElfSelectTrigger>
            <ElfSelectValue placeholder="Select a subsystem" />
          </ElfSelectTrigger>
        </ElfFieldControl>
        <ElfSelectContent>
          <ElfSelectItem value="drive">
            Drive
          </ElfSelectItem>
          <ElfSelectItem value="intake">
            Intake
          </ElfSelectItem>
          <ElfSelectItem value="shooter">
            Shooter
          </ElfSelectItem>
        </ElfSelectContent>
      </ElfSelect>
    </ElfField>
    <ElfField label="Quantity">
      <ElfFieldControl>
        <ElfInput type="number" min="0" placeholder="4" />
      </ElfFieldControl>
    </ElfField>
    <ElfField label="Notes" description="Visible to every team member." class="sm:col-span-2">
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
