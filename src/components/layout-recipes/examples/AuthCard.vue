<script setup lang="ts">
import { ElfButton, ElfCard, ElfCardContent, ElfCardDescription, ElfCardFooter, ElfCardHeader, ElfCardTitle, ElfField, ElfFieldControl, ElfInput } from '@xouyi/elfui'
</script>

<template>
  <!-- A full-height flex container centres the card; the card is capped at 24rem and never wider than the screen. -->
  <div class="flex min-h-[28rem] w-full items-center justify-center bg-background p-4">
    <ElfCard class="w-full max-w-sm">
      <ElfCardHeader class="text-center">
        <ElfCardTitle>Sign in</ElfCardTitle>
        <ElfCardDescription>Use the username and password from your administrator.</ElfCardDescription>
      </ElfCardHeader>
      <ElfCardContent>
        <form id="auth-card-form" class="grid gap-4" @submit.prevent>
          <ElfField label="Username">
            <ElfFieldControl>
              <ElfInput autocomplete="username" />
            </ElfFieldControl>
          </ElfField>
          <ElfField label="Password">
            <ElfFieldControl>
              <ElfInput type="password" autocomplete="current-password" />
            </ElfFieldControl>
          </ElfField>
        </form>
      </ElfCardContent>
      <ElfCardFooter>
        <ElfButton type="submit" form="auth-card-form" class="w-full">
          Sign in
        </ElfButton>
      </ElfCardFooter>
    </ElfCard>
  </div>
</template>
