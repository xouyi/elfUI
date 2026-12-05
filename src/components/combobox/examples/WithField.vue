<script setup lang="ts">
import { ElfButton, ElfCombobox, ElfComboboxAnchor, ElfComboboxEmpty, ElfComboboxInput, ElfComboboxItem, ElfComboboxItemIndicator, ElfComboboxList, ElfComboboxTrigger, ElfField, ElfFieldControl } from '@xouyi/elfui'
import { ref } from 'vue'

const leads = ['Ada Yilmaz', 'Deniz Kaya', 'Elif Demir', 'Mert Aydin']
const lead = ref('')
const submitted = ref(false)
const sent = ref(false)

function submit() {
  submitted.value = true
  sent.value = lead.value !== ''
}
</script>

<template>
  <form class="grid w-80 max-w-full gap-5" novalidate @submit.prevent="submit">
    <ElfField
      label="Project lead"
      description="Type to filter the roster."
      required
      :error="submitted && !lead ? 'Choose a project lead.' : ''"
    >
      <ElfCombobox v-model="lead">
        <ElfComboboxAnchor :invalid="submitted && !lead">
          <ElfFieldControl>
            <ElfComboboxInput placeholder="Search members" />
          </ElfFieldControl>
          <ElfComboboxTrigger />
        </ElfComboboxAnchor>
        <ElfComboboxList>
          <ElfComboboxEmpty />
          <ElfComboboxItem v-for="name in leads" :key="name" :value="name">
            {{ name }}
            <ElfComboboxItemIndicator />
          </ElfComboboxItem>
        </ElfComboboxList>
      </ElfCombobox>
    </ElfField>
    <ElfButton type="submit" class="w-fit">
      Assign lead
    </ElfButton>
    <p v-if="sent" role="status" class="text-sm text-muted-foreground">
      Lead assigned: {{ lead }}.
    </p>
  </form>
</template>
