<script setup lang="ts">
import { ElfInput, ElfInputGroup, ElfInputGroupAddon, ElfKbd, ElfKbdGroup } from '@xouyi/elfui'
import { Search } from '@lucide/vue'
</script>

<template>
  <ElfInputGroup class="max-w-sm">
    <ElfInputGroupAddon>
      <Search aria-hidden="true" />
    </ElfInputGroupAddon>
    <ElfInput placeholder="Search" aria-label="Search" />
    <ElfInputGroupAddon align="end">
      <ElfKbdGroup>
        <ElfKbd>⌘</ElfKbd>
        <ElfKbd>K</ElfKbd>
      </ElfKbdGroup>
    </ElfInputGroupAddon>
  </ElfInputGroup>
</template>
