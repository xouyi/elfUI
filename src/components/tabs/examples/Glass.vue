<script setup lang="ts">
import { ElfTabs, ElfTabsContent, ElfTabsList, ElfTabsTrigger } from '@xouyi/elfui'
</script>

<template>
  <div class="relative isolate w-full max-w-xl overflow-hidden rounded-xl p-6">
    <div aria-hidden="true" class="absolute inset-0 -z-10 bg-linear-to-br from-primary via-accent to-success" />
    <div aria-hidden="true" class="absolute -top-8 -left-8 -z-10 size-40 rounded-full bg-warning opacity-80 blur-2xl" />
    <div aria-hidden="true" class="absolute -right-6 -bottom-10 -z-10 size-44 rounded-full bg-destructive opacity-70 blur-2xl" />
    <ElfTabs default-value="overview" class="w-full max-w-md">
      <ElfTabsList glass aria-label="Sections">
        <ElfTabsTrigger value="overview">
          Overview
        </ElfTabsTrigger>
        <ElfTabsTrigger value="members">
          Members
        </ElfTabsTrigger>
        <ElfTabsTrigger value="settings">
          Settings
        </ElfTabsTrigger>
      </ElfTabsList>
      <ElfTabsContent value="overview" class="text-sm text-foreground">
        Team overview and recent activity.
      </ElfTabsContent>
      <ElfTabsContent value="members" class="text-sm text-foreground">
        Member list and roles.
      </ElfTabsContent>
      <ElfTabsContent value="settings" class="text-sm text-foreground">
        Workspace settings.
      </ElfTabsContent>
    </ElfTabs>
  </div>
</template>
