<script setup lang="ts">
import type { SettingsTab } from './data'
import AccountPanel from './AccountPanel.vue'
import AppearancePanel from './AppearancePanel.vue'
import BillingPanel from './BillingPanel.vue'
import DangerPanel from './DangerPanel.vue'
import { tabs } from './data'
import NotificationsPanel from './NotificationsPanel.vue'
import ProfilePanel from './ProfilePanel.vue'

const tab = ref<SettingsTab>('profile')
const glass = ref(false)
</script>

<template>
  <div class="relative isolate min-h-dvh overflow-x-clip">
    <div v-if="glass" aria-hidden="true" class="absolute inset-0 -z-10">
      <div class="absolute inset-0 bg-linear-to-br from-primary/60 via-accent/40 to-success/40" />
      <div class="absolute -top-16 left-1/4 size-80 rounded-full bg-warning/50 blur-3xl" />
      <div class="absolute right-0 bottom-24 size-96 rounded-full bg-destructive/40 blur-3xl" />
    </div>
    <main class="mx-auto w-full max-w-5xl px-4 pt-8 pb-24 sm:px-6 lg:pt-12">
      <header class="mb-8 grid gap-1">
        <h1 class="text-2xl font-bold tracking-tight sm:text-3xl">
          Settings
        </h1>
        <p class="text-sm text-muted-foreground">
          Manage your profile, security, notifications and billing.
        </p>
      </header>

      <ElfTabs v-model="tab" orientation="vertical" class="gap-6 lg:flex-row lg:gap-10">
        <ElfTabsList aria-label="Settings sections" :glass="glass" class="h-auto w-full max-w-full justify-start overflow-x-auto lg:w-56 lg:shrink-0 lg:flex-col lg:items-stretch lg:self-start">
          <ElfTabsTrigger v-for="t in tabs" :key="t.id" :value="t.id" class="h-9 flex-none justify-start lg:flex-none">
            <component :is="t.icon" aria-hidden="true" /> {{ t.label }}
          </ElfTabsTrigger>
        </ElfTabsList>

        <div class="min-w-0 flex-1">
          <ElfTabsContent value="profile">
            <ProfilePanel :glass="glass" />
          </ElfTabsContent>
          <ElfTabsContent value="account">
            <AccountPanel :glass="glass" />
          </ElfTabsContent>
          <ElfTabsContent value="notifications">
            <NotificationsPanel :glass="glass" />
          </ElfTabsContent>
          <ElfTabsContent value="appearance">
            <AppearancePanel v-model:glass-on="glass" :glass="glass" />
          </ElfTabsContent>
          <ElfTabsContent value="billing">
            <BillingPanel :glass="glass" />
          </ElfTabsContent>
          <ElfTabsContent value="danger">
            <DangerPanel :glass="glass" />
          </ElfTabsContent>
        </div>
      </ElfTabs>
    </main>
  </div>
</template>
