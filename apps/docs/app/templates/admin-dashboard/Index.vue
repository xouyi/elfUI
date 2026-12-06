<script setup lang="ts">
import type { ViewId } from './data'
import AdminHeader from './AdminHeader.vue'
import AdminSidebar from './AdminSidebar.vue'
import DashboardView from './DashboardView.vue'
import UsersView from './UsersView.vue'

const view = ref<ViewId>('dashboard')
</script>

<template>
  <ElfSidebarProvider storage-key="elfui-example-admin-sidebar">
    <AdminSidebar v-model:view="view" />
    <ElfSidebarInset class="min-w-0">
      <AdminHeader :view="view" />
      <div class="flex-1 p-4 pb-20 sm:p-6 sm:pb-20">
        <DashboardView v-if="view === 'dashboard'" />
        <UsersView v-else />
      </div>
    </ElfSidebarInset>
  </ElfSidebarProvider>
</template>
