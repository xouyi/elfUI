<script setup lang="ts">
import { ElfInput, ElfInputGroup, ElfInputGroupAddon, ElfInputGroupText } from '@xouyi/elfui'
import { Search } from '@lucide/vue'
</script>

<template>
  <div class="relative isolate w-full max-w-xl overflow-hidden rounded-xl p-6">
    <div aria-hidden="true" class="absolute inset-0 -z-10 bg-linear-to-br from-primary via-accent to-success" />
    <div aria-hidden="true" class="absolute -top-8 -left-8 -z-10 size-40 rounded-full bg-warning opacity-80 blur-2xl" />
    <div aria-hidden="true" class="absolute -right-6 -bottom-10 -z-10 size-44 rounded-full bg-destructive opacity-70 blur-2xl" />
    <div class="flex max-w-sm flex-col gap-3">
      <ElfInputGroup glass>
        <ElfInputGroupAddon>
          <Search aria-hidden="true" />
        </ElfInputGroupAddon>
        <ElfInput placeholder="Search" aria-label="Search" />
      </ElfInputGroup>
      <ElfInputGroup glass>
        <ElfInput placeholder="example" aria-label="Domain name" />
        <ElfInputGroupAddon align="end">
          <ElfInputGroupText>.com</ElfInputGroupText>
        </ElfInputGroupAddon>
      </ElfInputGroup>
    </div>
  </div>
</template>
