<script setup lang="ts">
import { ElfCombobox, ElfComboboxAnchor, ElfComboboxEmpty, ElfComboboxInput, ElfComboboxItem, ElfComboboxItemIndicator, ElfComboboxList, ElfComboboxTrigger } from '@xouyi/elfui'
import { ref } from 'vue'

const members = ['Ada Yilmaz', 'Deniz Kaya', 'Elif Demir', 'Mert Aydin']
const member = ref('')
</script>

<template>
  <div class="relative isolate w-full max-w-xl min-h-60 overflow-hidden rounded-xl p-6">
    <div aria-hidden="true" class="absolute inset-0 -z-10 bg-linear-to-br from-primary via-accent to-success" />
    <div aria-hidden="true" class="absolute -top-8 -left-8 -z-10 size-40 rounded-full bg-warning opacity-80 blur-2xl" />
    <div aria-hidden="true" class="absolute -right-6 -bottom-10 -z-10 size-44 rounded-full bg-destructive opacity-70 blur-2xl" />
    <div class="grid w-64 gap-2 rounded-md bg-card p-3">
      <ElfCombobox v-model="member">
        <ElfComboboxAnchor glass>
          <ElfComboboxInput aria-label="Team member" placeholder="Pick a team member" />
          <ElfComboboxTrigger />
        </ElfComboboxAnchor>
        <ElfComboboxList glass>
          <ElfComboboxEmpty />
          <ElfComboboxItem v-for="name in members" :key="name" :value="name">
            {{ name }}
            <ElfComboboxItemIndicator />
          </ElfComboboxItem>
        </ElfComboboxList>
      </ElfCombobox>
    </div>
  </div>
</template>
