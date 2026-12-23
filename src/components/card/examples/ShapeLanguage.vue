<script setup lang="ts">
import { ElfBadge, ElfButton, ElfCard, ElfCardContent, ElfCardHeader, ElfCardTitle, ElfSeparator } from '@xouyi/elfui'
</script>

<template>
  <!-- The shape tokens are plain custom properties: a theme sets them, and so can any wrapper. -->
  <div class="w-full max-w-sm" style="--elf-corner: cut; --elf-rule: dashed; --elf-focus-style: bar">
    <ElfCard>
      <ElfCardHeader>
        <ElfCardTitle>Night shift</ElfCardTitle>
      </ElfCardHeader>
      <ElfCardContent class="space-y-4">
        <ElfBadge variant="outline">
          Cut corner
        </ElfBadge>
        <ElfSeparator />
        <ElfButton size="sm">
          Tab to see the focus bar
        </ElfButton>
      </ElfCardContent>
    </ElfCard>
  </div>
</template>
