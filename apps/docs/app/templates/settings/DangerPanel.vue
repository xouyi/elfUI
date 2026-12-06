<script setup lang="ts">
const props = defineProps<{ glass: boolean }>()

const signOutOpen = ref(false)
const deleteOpen = ref(false)
</script>

<template>
  <ElfCard :glass="props.glass" class="border-destructive/50">
    <ElfCardHeader>
      <ElfCardTitle as="h2">
        Danger zone
      </ElfCardTitle>
      <ElfCardDescription>These actions are hard to undo. Take a moment before you confirm.</ElfCardDescription>
    </ElfCardHeader>
    <ElfCardContent class="grid gap-5">
      <div class="flex flex-wrap items-center justify-between gap-3">
        <div class="grid gap-1">
          <p class="text-sm font-medium">
            Sign out everywhere
          </p>
          <p class="text-sm text-muted-foreground">
            End every active session on all devices except this one.
          </p>
        </div>
        <ElfButton variant="outline" @click="signOutOpen = true">
          Sign out all devices
        </ElfButton>
      </div>
      <ElfSeparator />
      <div class="flex flex-wrap items-center justify-between gap-3">
        <div class="grid gap-1">
          <p class="text-sm font-medium">
            Delete account
          </p>
          <p class="text-sm text-muted-foreground">
            Permanently remove your account, projects and invoices.
          </p>
        </div>
        <ElfButton variant="destructive" @click="deleteOpen = true">
          Delete account
        </ElfButton>
      </div>
    </ElfCardContent>

    <ElfAlertDialog v-model:open="signOutOpen">
      <ElfAlertDialogContent>
        <ElfAlertDialogHeader>
          <ElfAlertDialogTitle>Sign out of all devices?</ElfAlertDialogTitle>
          <ElfAlertDialogDescription>Other browsers and phones will need to sign in again.</ElfAlertDialogDescription>
        </ElfAlertDialogHeader>
        <ElfAlertDialogFooter>
          <ElfAlertDialogCancel>Cancel</ElfAlertDialogCancel>
          <ElfAlertDialogAction @click="toast.success('Signed out of 3 other devices')">
            Sign out
          </ElfAlertDialogAction>
        </ElfAlertDialogFooter>
      </ElfAlertDialogContent>
    </ElfAlertDialog>

    <ElfAlertDialog v-model:open="deleteOpen">
      <ElfAlertDialogContent>
        <ElfAlertDialogHeader>
          <ElfAlertDialogTitle>Delete your account?</ElfAlertDialogTitle>
          <ElfAlertDialogDescription>All of your projects and invoices will be removed for good. This cannot be undone.</ElfAlertDialogDescription>
        </ElfAlertDialogHeader>
        <ElfAlertDialogFooter>
          <ElfAlertDialogCancel>Keep my account</ElfAlertDialogCancel>
          <ElfAlertDialogAction variant="destructive" @click="toast.error('Account deletion scheduled', { description: 'This is a demo, nothing was deleted.' })">
            Yes, delete it
          </ElfAlertDialogAction>
        </ElfAlertDialogFooter>
      </ElfAlertDialogContent>
    </ElfAlertDialog>
  </ElfCard>
</template>
