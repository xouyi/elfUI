<script setup lang="ts">
import { ElfBadge, ElfButton, ElfItem, ElfItemContent, ElfItemDescription, ElfItemFooter, ElfItemHeader, ElfItemMedia, ElfItemTitle } from '@xouyi/elfui'
</script>

<template>
  <ElfItem variant="muted" class="max-w-md">
    <ElfItemHeader>
      <ElfBadge variant="outline">
        Order 214
      </ElfBadge>
      <span class="text-muted-foreground">Friday</span>
    </ElfItemHeader>
    <ElfItemMedia variant="image">
      <svg viewBox="0 0 40 40" role="img" aria-label="Round loaf">
        <rect width="40" height="40" class="fill-muted" />
        <ellipse cx="20" cy="23" rx="15" ry="11" class="fill-muted-foreground" />
      </svg>
    </ElfItemMedia>
    <ElfItemContent>
      <ElfItemTitle>Walnut loaf</ElfItemTitle>
      <ElfItemDescription>Two loaves, sliced.</ElfItemDescription>
    </ElfItemContent>
    <ElfItemFooter>
      <span class="tabular-nums">12.40</span>
      <ElfButton size="sm" variant="outline">
        View receipt
      </ElfButton>
    </ElfItemFooter>
  </ElfItem>
</template>
