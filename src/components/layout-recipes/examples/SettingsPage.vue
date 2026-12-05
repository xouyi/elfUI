<script setup lang="ts">
import { ElfButton, ElfCard, ElfCardContent, ElfCardDescription, ElfCardFooter, ElfCardHeader, ElfCardTitle, ElfField, ElfFieldControl, ElfFieldDescription, ElfFieldLabel, ElfInput, ElfSwitch, ElfTabs, ElfTabsContent, ElfTabsList, ElfTabsTrigger } from '@xouyi/elfui'
import { ref } from 'vue'

const digest = ref(true)
const mentions = ref(true)
</script>

<template>
  <div class="flex w-full max-w-2xl flex-col gap-4">
    <div>
      <h2 class="text-2xl font-semibold tracking-tight">
        Settings
      </h2>
      <p class="text-sm text-muted-foreground">
        Manage your profile and notifications.
      </p>
    </div>
    <ElfTabs default-value="profile" class="w-full">
      <ElfTabsList aria-label="Settings sections">
        <ElfTabsTrigger value="profile">
          Profile
        </ElfTabsTrigger>
        <ElfTabsTrigger value="notifications">
          Notifications
        </ElfTabsTrigger>
      </ElfTabsList>
      <ElfTabsContent value="profile">
        <ElfCard>
          <ElfCardHeader>
            <ElfCardTitle>Profile</ElfCardTitle>
            <ElfCardDescription>How you appear to the rest of the team.</ElfCardDescription>
          </ElfCardHeader>
          <ElfCardContent class="grid gap-5">
            <ElfField label="Display name">
              <ElfFieldControl>
                <ElfInput default-value="Ayşe Yılmaz" />
              </ElfFieldControl>
            </ElfField>
            <ElfField label="Email" description="Used for sign-in and the weekly digest.">
              <ElfFieldControl>
                <ElfInput type="email" default-value="ayse@example.com" />
              </ElfFieldControl>
            </ElfField>
          </ElfCardContent>
          <ElfCardFooter class="justify-end">
            <ElfButton>Save changes</ElfButton>
          </ElfCardFooter>
        </ElfCard>
      </ElfTabsContent>
      <ElfTabsContent value="notifications">
        <ElfCard>
          <ElfCardHeader>
            <ElfCardTitle>Notifications</ElfCardTitle>
            <ElfCardDescription>Choose what reaches your inbox.</ElfCardDescription>
          </ElfCardHeader>
          <ElfCardContent class="grid gap-5">
            <ElfField>
              <div class="flex items-center justify-between gap-4">
                <ElfFieldLabel>Weekly digest</ElfFieldLabel>
                <ElfFieldControl>
                  <ElfSwitch v-model="digest" />
                </ElfFieldControl>
              </div>
              <ElfFieldDescription>One email every Monday.</ElfFieldDescription>
            </ElfField>
            <ElfField>
              <div class="flex items-center justify-between gap-4">
                <ElfFieldLabel>Mentions</ElfFieldLabel>
                <ElfFieldControl>
                  <ElfSwitch v-model="mentions" />
                </ElfFieldControl>
              </div>
              <ElfFieldDescription>When someone mentions you in a thread.</ElfFieldDescription>
            </ElfField>
          </ElfCardContent>
        </ElfCard>
      </ElfTabsContent>
    </ElfTabs>
  </div>
</template>
