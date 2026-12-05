<script setup lang="ts">
import { ElfInput, ElfInputGroup, ElfInputGroupAddon } from '@xouyi/elfui'
import { Search } from '@lucide/vue'
</script>

<template>
  <ElfInputGroup class="max-w-sm">
    <ElfInputGroupAddon>
      <Search aria-hidden="true" />
    </ElfInputGroupAddon>
    <ElfInput placeholder="Search teams" aria-label="Search teams" />
  </ElfInputGroup>
</template>
