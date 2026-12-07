<script setup lang="ts">
import type { ViewId } from './data'
import { Bell, CreditCard, LogOut, Search, Settings, User } from '@lucide/vue'
import { notifications } from './data'

defineProps<{ view: ViewId }>()

const unread = ref(notifications.length)
const query = ref('')

function clearNotifications() {
  unread.value = 0
  toast.success('All caught up')
}
</script>

<template>
  <header class="sticky top-0 z-20 flex h-14 shrink-0 items-center gap-2 border-b bg-background/95 px-3 backdrop-blur sm:px-4">
    <ElfSidebarTrigger />
    <ElfSeparator orientation="vertical" class="mx-1 h-5" />
    <ElfBreadcrumb class="min-w-0 max-sm:hidden">
      <ElfBreadcrumbList>
        <ElfBreadcrumbItem>
          <ElfBreadcrumbLink href="#" @click.prevent>
            Elfstream
          </ElfBreadcrumbLink>
        </ElfBreadcrumbItem>
        <ElfBreadcrumbSeparator />
        <ElfBreadcrumbItem>
          <ElfBreadcrumbPage>{{ view === 'dashboard' ? 'Dashboard' : 'Users' }}</ElfBreadcrumbPage>
        </ElfBreadcrumbItem>
      </ElfBreadcrumbList>
    </ElfBreadcrumb>

    <div class="ml-auto flex items-center gap-1.5">
      <ElfInputGroup class="hidden w-56 md:flex lg:w-72">
        <ElfInputGroupAddon>
          <Search aria-hidden="true" />
        </ElfInputGroupAddon>
        <ElfInput v-model="query" type="search" placeholder="Search orders, users..." aria-label="Search the console" />
      </ElfInputGroup>

      <ElfPopover>
        <ElfPopoverTrigger as-child>
          <ElfButton variant="ghost" size="icon" class="relative" :aria-label="unread ? `Notifications, ${unread} unread` : 'Notifications'">
            <Bell aria-hidden="true" />
            <span v-if="unread" class="absolute top-1.5 right-1.5 size-2 rounded-(--elf-radius-pill) bg-primary" aria-hidden="true" />
          </ElfButton>
        </ElfPopoverTrigger>
        <ElfPopoverContent align="end" class="w-80 p-0">
          <div class="flex items-center justify-between border-b px-4 py-3">
            <h2 class="text-sm font-semibold">
              Notifications
            </h2>
            <ElfButton variant="underline" size="sm" class="h-auto p-0" :disabled="!unread" @click="clearNotifications">
              Mark all as read
            </ElfButton>
          </div>
          <ul class="divide-y" role="list">
            <li v-for="n in notifications" :key="n.id" class="grid gap-0.5 px-4 py-3 text-sm">
              <span class="font-medium">{{ n.title }}</span>
              <span class="text-muted-foreground">{{ n.text }}</span>
              <span class="text-xs text-muted-foreground">{{ n.time }}</span>
            </li>
          </ul>
        </ElfPopoverContent>
      </ElfPopover>

      <ElfThemeSwitcher class="hidden w-32 lg:flex" />
      <ElfThemeSwitcher variant="toggle" class="lg:hidden" />

      <ElfDropdownMenu>
        <ElfDropdownMenuTrigger as-child>
          <ElfButton variant="ghost" size="icon" class="rounded-(--elf-radius-pill)" aria-label="AW, account menu">
            <ElfAvatar>
              <ElfAvatarFallback name="Ada Whitfield" />
            </ElfAvatar>
          </ElfButton>
        </ElfDropdownMenuTrigger>
        <ElfDropdownMenuContent align="end" class="w-56">
          <ElfDropdownMenuLabel class="grid font-normal">
            <span class="font-medium">Ada Whitfield</span>
            <span class="text-xs text-muted-foreground">ada@example.com</span>
          </ElfDropdownMenuLabel>
          <ElfDropdownMenuSeparator />
          <ElfDropdownMenuGroup>
            <ElfDropdownMenuItem @select="toast.info('Profile is not part of this demo')">
              <User /> Profile
            </ElfDropdownMenuItem>
            <ElfDropdownMenuItem @select="toast.info('Billing is not part of this demo')">
              <CreditCard /> Billing
            </ElfDropdownMenuItem>
            <ElfDropdownMenuItem @select="toast.info('Settings is not part of this demo')">
              <Settings /> Settings
            </ElfDropdownMenuItem>
          </ElfDropdownMenuGroup>
          <ElfDropdownMenuSeparator />
          <ElfDropdownMenuItem @select="toast.success('Signed out (demo)')">
            <LogOut /> Sign out
          </ElfDropdownMenuItem>
        </ElfDropdownMenuContent>
      </ElfDropdownMenu>
    </div>
  </header>
</template>
