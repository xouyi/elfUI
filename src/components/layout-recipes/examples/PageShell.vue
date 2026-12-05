<script setup lang="ts">
import { Bell, Boxes, LayoutDashboard, Settings, Users } from '@lucide/vue'
import { ElfAvatar, ElfAvatarFallback, ElfSidebar, ElfSidebarContent, ElfSidebarGroup, ElfSidebarGroupContent, ElfSidebarHeader, ElfSidebarInset, ElfSidebarMenu, ElfSidebarMenuButton, ElfSidebarMenuItem, ElfSidebarProvider, ElfSidebarTrigger, ElfButton } from '@xouyi/elfui'
import { ref } from 'vue'

const active = ref('Dashboard')
const nav = [
  { title: 'Dashboard', icon: LayoutDashboard },
  { title: 'Inventory', icon: Boxes },
  { title: 'Team', icon: Users },
  { title: 'Settings', icon: Settings },
]
</script>

<template>
  <!-- Shell: the provider owns the viewport height; the inset scrolls, the header stays. -->
  <ElfSidebarProvider class="h-[26rem] min-h-0 w-full overflow-hidden rounded-lg border">
    <ElfSidebar collapsible="icon" label="Main navigation">
      <ElfSidebarHeader>
        <span class="px-2 py-1 font-semibold">Novatron</span>
      </ElfSidebarHeader>
      <ElfSidebarContent>
        <ElfSidebarGroup>
          <ElfSidebarGroupContent>
            <ElfSidebarMenu>
              <ElfSidebarMenuItem v-for="item in nav" :key="item.title">
                <ElfSidebarMenuButton :is-active="active === item.title" :tooltip="item.title" as-child>
                  <a href="#" @click.prevent="active = item.title">
                    <component :is="item.icon" />
                    <span>{{ item.title }}</span>
                  </a>
                </ElfSidebarMenuButton>
              </ElfSidebarMenuItem>
            </ElfSidebarMenu>
          </ElfSidebarGroupContent>
        </ElfSidebarGroup>
      </ElfSidebarContent>
    </ElfSidebar>
    <ElfSidebarInset class="min-w-0 overflow-auto">
      <header class="sticky top-0 z-10 flex h-14 shrink-0 items-center gap-2 border-b bg-background px-3">
        <ElfSidebarTrigger />
        <h2 class="min-w-0 flex-1 truncate text-sm font-medium">
          {{ active }}
        </h2>
        <ElfButton variant="ghost" size="icon" aria-label="Notifications">
          <Bell />
        </ElfButton>
        <ElfAvatar>
          <ElfAvatarFallback>NR</ElfAvatarFallback>
        </ElfAvatar>
      </header>
      <div class="mx-auto flex w-full max-w-5xl flex-col gap-4 p-4 sm:p-6">
        <p class="text-sm text-muted-foreground">
          The page content goes here. It scrolls under the sticky header while the sidebar stays put. Below 768px the sidebar becomes an off-canvas sheet opened from the header button.
        </p>
        <div class="grid gap-4 sm:grid-cols-2">
          <div class="h-32 rounded-lg border bg-card" />
          <div class="h-32 rounded-lg border bg-card" />
          <div class="h-32 rounded-lg border bg-card sm:col-span-2" />
        </div>
      </div>
    </ElfSidebarInset>
  </ElfSidebarProvider>
</template>
