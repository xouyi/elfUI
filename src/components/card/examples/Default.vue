<script setup lang="ts">
import { ElfBadge, ElfButton, ElfCard, ElfCardAction, ElfCardContent, ElfCardDescription, ElfCardFooter, ElfCardHeader, ElfCardTitle } from '@xouyi/elfui'
</script>

<template>
  <ElfCard class="w-full max-w-sm">
    <ElfCardHeader>
      <ElfCardTitle>Parcel status</ElfCardTitle>
      <ElfCardDescription>Tracking summary for the last delivery.</ElfCardDescription>
      <ElfCardAction>
        <ElfBadge variant="success">
          Ready
        </ElfBadge>
      </ElfCardAction>
    </ElfCardHeader>
    <ElfCardContent>
      <p class="text-sm">
        All checkpoints scanned. Expected arrival 14:20.
      </p>
    </ElfCardContent>
    <ElfCardFooter class="gap-2">
      <ElfButton size="sm">
        Open log
      </ElfButton>
      <ElfButton size="sm" variant="outline">
        Dismiss
      </ElfButton>
    </ElfCardFooter>
  </ElfCard>
</template>
