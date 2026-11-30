<script setup lang="ts">
import { Inbox, LayoutDashboard, Settings } from '@lucide/vue'
import { ElfSidebar, ElfSidebarContent, ElfSidebarGroup, ElfSidebarGroupContent, ElfSidebarInset, ElfSidebarMenu, ElfSidebarMenuButton, ElfSidebarMenuItem, ElfSidebarProvider, ElfSidebarTrigger } from '@xouyi/elfui'

const items = [
  { title: 'Dashboard', icon: LayoutDashboard },
  { title: 'Inbox', icon: Inbox },
  { title: 'Settings', icon: Settings },
]
</script>

<template>
  <div class="relative isolate w-full overflow-hidden rounded-xl p-2">
    <div aria-hidden="true" class="absolute inset-0 -z-10 bg-linear-to-br from-primary via-accent to-success" />
    <div aria-hidden="true" class="absolute -top-8 -left-8 -z-10 size-40 rounded-full bg-warning opacity-80 blur-2xl" />
    <div aria-hidden="true" class="absolute -right-6 -bottom-10 -z-10 size-44 rounded-full bg-destructive opacity-70 blur-2xl" />
    <ElfSidebarProvider class="h-72 min-h-0 overflow-hidden rounded-lg">
      <ElfSidebar glass variant="floating" collapsible="icon" label="Main navigation">
        <ElfSidebarContent>
          <ElfSidebarGroup>
            <ElfSidebarGroupContent>
              <ElfSidebarMenu>
                <ElfSidebarMenuItem v-for="item in items" :key="item.title">
                  <ElfSidebarMenuButton :is-active="item.title === 'Dashboard'" :tooltip="item.title" as-child>
                    <a href="#" @click.prevent>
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
      <ElfSidebarInset class="bg-transparent">
        <header class="flex h-14 shrink-0 items-center gap-2 px-3">
          <ElfSidebarTrigger />
          <span class="text-sm text-foreground">Glass sidebar</span>
        </header>
      </ElfSidebarInset>
    </ElfSidebarProvider>
  </div>
</template>
