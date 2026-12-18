<script setup lang="ts">
import {
  ElfSelect,
  ElfSelectContent,
  ElfSelectGroup,
  ElfSelectItem,
  ElfSelectLabel,
  ElfSelectSeparator,
  ElfSelectTrigger,
  ElfSelectValue,
} from '@xouyi/elfui'
</script>

<template>
  <ElfSelect default-value="lisbon">
    <ElfSelectTrigger class="w-64" aria-label="Festival location">
      <ElfSelectValue placeholder="Choose a festival" />
    </ElfSelectTrigger>
    <ElfSelectContent>
      <ElfSelectGroup>
        <ElfSelectLabel>Portugal</ElfSelectLabel>
        <ElfSelectItem value="lisbon">
          Lisbon Film Days
        </ElfSelectItem>
        <ElfSelectItem value="porto">
          Porto Short Films
        </ElfSelectItem>
      </ElfSelectGroup>
      <ElfSelectSeparator />
      <ElfSelectGroup>
        <ElfSelectLabel>Europe</ElfSelectLabel>
        <ElfSelectItem value="rotterdam">
          Rotterdam Documentary Week
        </ElfSelectItem>
        <ElfSelectItem value="lyon" disabled>
          Lyon Night Screenings (full)
        </ElfSelectItem>
      </ElfSelectGroup>
    </ElfSelectContent>
  </ElfSelect>
</template>
