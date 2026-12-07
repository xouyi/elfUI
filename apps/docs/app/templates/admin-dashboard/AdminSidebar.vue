<script setup lang="ts">
import type { Component } from 'vue'
import type { ViewId } from './data'
import { users } from './data'
import { BarChart3, ChevronRight, CreditCard, LayoutDashboard, LifeBuoy, Package, Receipt, Settings, ShieldCheck, Users } from '@lucide/vue'

interface NavItem {
  title: string
  icon: Component
  view?: ViewId
  children?: string[]
}

interface NavGroup {
  label: string
  items: NavItem[]
}

const view = defineModel<ViewId>('view', { required: true })

const groups: NavGroup[] = [
  {
    label: 'Overview',
    items: [
      { title: 'Dashboard', icon: LayoutDashboard, view: 'dashboard' },
      { title: 'Users', icon: Users, view: 'users' },
    ],
  },
  {
    label: 'Commerce',
    items: [
      { title: 'Orders', icon: Receipt, children: ['All orders', 'Subscriptions', 'Returns'] },
      { title: 'Products', icon: Package },
      { title: 'Analytics', icon: BarChart3 },
      { title: 'Payouts', icon: CreditCard },
    ],
  },
]

function open(item: NavItem, label = item.title) {
  if (item.view) {
    view.value = item.view
    return
  }
  toast.info(`${label} is not part of this demo`)
}
</script>

<template>
  <ElfSidebar collapsible="icon" label="Main navigation">
    <ElfSidebarHeader>
      <ElfSidebarMenu>
        <ElfSidebarMenuItem>
          <ElfSidebarMenuButton size="lg" tooltip="Elfstream Admin" as-child>
            <a href="#" @click.prevent="view = 'dashboard'">
              <span class="flex size-8 shrink-0 items-center justify-center rounded-md bg-primary text-primary-foreground">
                <ShieldCheck class="size-4" aria-hidden="true" />
              </span>
              <span class="grid leading-tight">
                <span class="font-semibold">Elfstream</span>
                <span class="text-xs text-muted-foreground">Admin console</span>
              </span>
            </a>
          </ElfSidebarMenuButton>
        </ElfSidebarMenuItem>
      </ElfSidebarMenu>
    </ElfSidebarHeader>
    <ElfSidebarSeparator />
    <ElfSidebarContent>
      <ElfSidebarGroup v-for="group in groups" :key="group.label">
        <ElfSidebarGroupLabel>{{ group.label }}</ElfSidebarGroupLabel>
        <ElfSidebarGroupContent>
          <ElfSidebarMenu>
            <template v-for="item in group.items" :key="item.title">
              <ElfCollapsible v-if="item.children" as-child class="group/collapsible">
                <ElfSidebarMenuItem>
                  <ElfCollapsibleTrigger as-child>
                    <ElfSidebarMenuButton :tooltip="item.title">
                      <component :is="item.icon" />
                      <span>{{ item.title }}</span>
                      <ChevronRight class="ml-auto transition-transform group-data-[state=open]/collapsible:rotate-90 motion-reduce:transition-none" aria-hidden="true" />
                    </ElfSidebarMenuButton>
                  </ElfCollapsibleTrigger>
                  <ElfCollapsibleContent>
                    <ElfSidebarMenuSub>
                      <ElfSidebarMenuSubItem v-for="child in item.children" :key="child">
                        <ElfSidebarMenuSubButton as="a" href="#" @click.prevent="open(item, child)">
                          <span>{{ child }}</span>
                        </ElfSidebarMenuSubButton>
                      </ElfSidebarMenuSubItem>
                    </ElfSidebarMenuSub>
                  </ElfCollapsibleContent>
                </ElfSidebarMenuItem>
              </ElfCollapsible>
              <ElfSidebarMenuItem v-else>
                <ElfSidebarMenuButton :is-active="item.view === view" :tooltip="item.title" as-child>
                  <a href="#" @click.prevent="open(item)">
                    <component :is="item.icon" />
                    <span>{{ item.title }}</span>
                  </a>
                </ElfSidebarMenuButton>
                <ElfSidebarMenuBadge v-if="item.view === 'users'">
                  {{ users.length }}<span class="sr-only"> users</span>
                </ElfSidebarMenuBadge>
              </ElfSidebarMenuItem>
            </template>
          </ElfSidebarMenu>
        </ElfSidebarGroupContent>
      </ElfSidebarGroup>
    </ElfSidebarContent>
    <ElfSidebarFooter>
      <ElfSidebarMenu>
        <ElfSidebarMenuItem>
          <ElfSidebarMenuButton tooltip="Support" as-child>
            <a href="#" @click.prevent="toast.info('Support is not part of this demo')">
              <LifeBuoy />
              <span>Support</span>
            </a>
          </ElfSidebarMenuButton>
        </ElfSidebarMenuItem>
        <ElfSidebarMenuItem>
          <ElfSidebarMenuButton tooltip="Settings" as-child>
            <a href="#" @click.prevent="toast.info('Open the Settings example from the gallery')">
              <Settings />
              <span>Settings</span>
            </a>
          </ElfSidebarMenuButton>
        </ElfSidebarMenuItem>
      </ElfSidebarMenu>
    </ElfSidebarFooter>
    <template #rail>
      <ElfSidebarRail />
    </template>
  </ElfSidebar>
</template>
