<script setup lang="ts">
import { ElfBadge, ElfButton, ElfCard, ElfCardAction, ElfCardContent, ElfCardDescription, ElfCardFooter, ElfCardHeader, ElfCardTitle } from '@xouyi/elfui'
</script>

<template>
  <div class="relative isolate w-full max-w-xl overflow-hidden rounded-xl p-6">
    <div aria-hidden="true" class="absolute inset-0 -z-10 bg-linear-to-br from-primary via-accent to-success" />
    <div aria-hidden="true" class="absolute -top-8 -left-8 -z-10 size-40 rounded-full bg-warning opacity-80 blur-2xl" />
    <div aria-hidden="true" class="absolute -right-6 -bottom-10 -z-10 size-44 rounded-full bg-destructive opacity-70 blur-2xl" />
    <ElfCard glass class="w-full max-w-sm">
      <ElfCardHeader>
        <ElfCardTitle>Robot status</ElfCardTitle>
        <ElfCardDescription>Last match diagnostics.</ElfCardDescription>
        <ElfCardAction>
          <ElfBadge variant="success" glass>
            Ready
          </ElfBadge>
        </ElfCardAction>
      </ElfCardHeader>
      <ElfCardContent>
        <p class="text-sm">
          All swerve modules calibrated.
        </p>
      </ElfCardContent>
      <ElfCardFooter class="gap-2">
        <ElfButton size="sm" glass>
          Open log
        </ElfButton>
        <ElfButton size="sm" variant="outline" glass>
          Dismiss
        </ElfButton>
      </ElfCardFooter>
    </ElfCard>
  </div>
</template>
