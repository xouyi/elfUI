<script setup lang="ts">
import { ElfButton, useToast } from '@xouyi/elfui'

// Mount one <ElfToaster glass /> in app.vue to make every toast glass, or set `glass` on a single toast as here.
const { toast } = useToast()
</script>

<template>
  <div class="relative isolate w-full max-w-xl overflow-hidden rounded-xl p-6">
    <div aria-hidden="true" class="absolute inset-0 -z-10 bg-linear-to-br from-primary via-accent to-success" />
    <div aria-hidden="true" class="absolute -top-8 -left-8 -z-10 size-40 rounded-full bg-warning opacity-80 blur-2xl" />
    <div aria-hidden="true" class="absolute -right-6 -bottom-10 -z-10 size-44 rounded-full bg-destructive opacity-70 blur-2xl" />
    <div class="flex flex-wrap gap-2">
      <ElfButton variant="outline" glass @click="toast('Roster saved', { glass: true, description: 'Your changes are visible to every member.' })">
        Glass toast
      </ElfButton>
      <ElfButton variant="outline" glass @click="toast('Upload failed', { glass: true, variant: 'destructive', description: 'Check your connection and retry.' })">
        Glass error toast
      </ElfButton>
    </div>
  </div>
</template>
