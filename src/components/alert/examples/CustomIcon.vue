<script setup lang="ts">
import { ElfAlert, ElfAlertDescription, ElfAlertTitle } from '@xouyi/elfui'
import { Utensils } from '@lucide/vue'
</script>

<template>
  <div class="grid max-w-lg gap-4">
    <ElfAlert>
      <template #icon>
        <Utensils />
      </template>
      <ElfAlertTitle>New autumn menu</ElfAlertTitle>
      <ElfAlertDescription>The recipe cards are out. Read them before Thursday's meeting.</ElfAlertDescription>
    </ElfAlert>
    <ElfAlert :show-icon="false" role="none">
      <ElfAlertTitle>Title only, no icon</ElfAlertTitle>
    </ElfAlert>
  </div>
</template>
