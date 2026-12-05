<script setup lang="ts">
import { Plus } from '@lucide/vue'
import { ElfBreadcrumb, ElfBreadcrumbItem, ElfBreadcrumbLink, ElfBreadcrumbList, ElfBreadcrumbPage, ElfBreadcrumbSeparator, ElfButton } from '@xouyi/elfui'
</script>

<template>
  <!-- Breadcrumbs, then a row that stacks on phones: title block grows, actions wrap underneath. -->
  <div class="flex w-full flex-col gap-4">
    <ElfBreadcrumb>
      <ElfBreadcrumbList>
        <ElfBreadcrumbItem>
          <ElfBreadcrumbLink href="#home">
            Admin
          </ElfBreadcrumbLink>
        </ElfBreadcrumbItem>
        <ElfBreadcrumbSeparator />
        <ElfBreadcrumbItem>
          <ElfBreadcrumbLink href="#inventory">
            Inventory
          </ElfBreadcrumbLink>
        </ElfBreadcrumbItem>
        <ElfBreadcrumbSeparator />
        <ElfBreadcrumbItem>
          <ElfBreadcrumbPage>Parts</ElfBreadcrumbPage>
        </ElfBreadcrumbItem>
      </ElfBreadcrumbList>
    </ElfBreadcrumb>
    <div class="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
      <div class="min-w-0">
        <h2 class="text-2xl font-semibold tracking-tight">
          Parts
        </h2>
        <p class="text-sm text-muted-foreground">
          Every part the team owns, by shelf and subsystem.
        </p>
      </div>
      <div class="flex flex-wrap gap-2">
        <ElfButton variant="outline">
          Export
        </ElfButton>
        <ElfButton>
          <Plus />
          Add part
        </ElfButton>
      </div>
    </div>
  </div>
</template>
