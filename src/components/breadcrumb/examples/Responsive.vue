<script setup lang="ts">
import { ElfBreadcrumb, ElfBreadcrumbItem, ElfBreadcrumbLink, ElfBreadcrumbList, ElfBreadcrumbPage, ElfBreadcrumbSeparator } from '@xouyi/elfui'

const trail = ['Courses', 'Baking basics', 'Doughs and ferments', 'Judging a starter rise']
</script>

<template>
  <ElfBreadcrumb label="Lesson location">
    <ElfBreadcrumbList>
      <template v-for="(label, i) in trail" :key="label">
        <ElfBreadcrumbItem v-if="i < trail.length - 1">
          <ElfBreadcrumbLink :href="`#level-${i}`">
            {{ label }}
          </ElfBreadcrumbLink>
        </ElfBreadcrumbItem>
        <ElfBreadcrumbItem v-else>
          <ElfBreadcrumbPage>{{ label }}</ElfBreadcrumbPage>
        </ElfBreadcrumbItem>
        <ElfBreadcrumbSeparator v-if="i < trail.length - 1" />
      </template>
    </ElfBreadcrumbList>
  </ElfBreadcrumb>
</template>
