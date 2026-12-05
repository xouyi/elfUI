<script setup lang="ts">
import { ElfCombobox, ElfComboboxAnchor, ElfComboboxEmpty, ElfComboboxInput, ElfComboboxItem, ElfComboboxItemIndicator, ElfComboboxList, ElfComboboxTrigger } from '@xouyi/elfui'
import { ref } from 'vue'

interface Member { id: number, name: string, role: string }

const members: Member[] = [
  { id: 1, name: 'Ada Yilmaz', role: 'Programming' },
  { id: 2, name: 'Deniz Kaya', role: 'Mechanical' },
  { id: 3, name: 'Elif Demir', role: 'Electrical' },
  { id: 4, name: 'Mert Aydin', role: 'Outreach' },
  { id: 5, name: 'Selin Arslan', role: 'Design' },
]

const member = ref<Member>()
</script>

<template>
  <div class="grid w-full max-w-xs gap-2">
    <ElfCombobox v-model="member" by="id">
      <ElfComboboxAnchor>
        <ElfComboboxInput
          aria-label="Team member"
          placeholder="Pick a team member"
          :display-value="(value: Member) => value?.name ?? ''"
        />
        <ElfComboboxTrigger />
      </ElfComboboxAnchor>
      <ElfComboboxList>
        <ElfComboboxEmpty />
        <ElfComboboxItem v-for="m in members" :key="m.id" :value="m">
          {{ m.name }}
          <ElfComboboxItemIndicator />
        </ElfComboboxItem>
      </ElfComboboxList>
    </ElfCombobox>
    <p class="text-sm text-muted-foreground">
      {{ member ? `${member.name}, ${member.role}` : 'Nobody selected.' }}
    </p>
  </div>
</template>
