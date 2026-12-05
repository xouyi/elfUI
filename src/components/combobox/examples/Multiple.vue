<script setup lang="ts">
import { ElfBadge, ElfCombobox, ElfComboboxAnchor, ElfComboboxEmpty, ElfComboboxInput, ElfComboboxItem, ElfComboboxItemIndicator, ElfComboboxList, ElfComboboxTrigger } from '@xouyi/elfui'
import { X } from '@lucide/vue'
import { ref } from 'vue'

const members = ['Ada Yilmaz', 'Deniz Kaya', 'Elif Demir', 'Mert Aydin', 'Selin Arslan']
const selected = ref<string[]>(['Ada Yilmaz'])

function remove(name: string) {
  selected.value = selected.value.filter(n => n !== name)
}
</script>

<template>
  <div class="grid w-full max-w-sm gap-2">
    <ElfCombobox v-model="selected" multiple>
      <ElfComboboxAnchor class="flex-wrap py-1">
        <ElfBadge v-for="name in selected" :key="name" variant="secondary" class="gap-1">
          {{ name }}
          <button
            type="button"
            tabindex="-1"
            :aria-label="`Remove ${name}`"
            class="rounded-sm outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
            @click="remove(name)"
          >
            <X class="size-3" />
          </button>
        </ElfBadge>
        <ElfComboboxInput aria-label="Add team members" placeholder="Add a member" />
        <ElfComboboxTrigger />
      </ElfComboboxAnchor>
      <ElfComboboxList>
        <ElfComboboxEmpty />
        <ElfComboboxItem v-for="name in members" :key="name" :value="name">
          {{ name }}
          <ElfComboboxItemIndicator />
        </ElfComboboxItem>
      </ElfComboboxList>
    </ElfCombobox>
    <p class="text-sm text-muted-foreground">
      {{ selected.length }} selected
    </p>
  </div>
</template>
