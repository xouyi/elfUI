<script setup lang="ts">
import { ElfButton, ElfHoverCard, ElfHoverCardContent, ElfHoverCardTrigger } from '@xouyi/elfui'
</script>

<template>
  <div class="relative isolate flex min-h-64 w-full max-w-xl items-center justify-center gap-3 overflow-hidden rounded-xl p-6">
    <div aria-hidden="true" class="absolute inset-0 -z-10 bg-linear-to-br from-primary via-accent to-success" />
    <div aria-hidden="true" class="absolute -top-8 -left-8 -z-10 size-40 rounded-full bg-warning opacity-80 blur-2xl" />
    <div aria-hidden="true" class="absolute -right-6 -bottom-10 -z-10 size-44 rounded-full bg-destructive opacity-70 blur-2xl" />
    <ElfHoverCard default-open>
      <ElfHoverCardTrigger as-child>
        <ElfButton variant="outline" glass>
          @harbourbikes
        </ElfButton>
      </ElfHoverCardTrigger>
      <ElfHoverCardContent glass side="bottom">
        <p class="text-sm font-medium">
          Harbour Bikes
        </p>
        <p class="text-sm text-muted-foreground">
          Bike shop and repair workshop.
        </p>
      </ElfHoverCardContent>
    </ElfHoverCard>
  </div>
</template>
