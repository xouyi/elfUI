<script setup lang="ts">
import { ElfPrintPage } from '@xouyi/elfui'

const rows = [
  { item: 'Frame and bumpers', status: 'Passed' },
  { item: 'Battery and main breaker', status: 'Passed' },
  { item: 'Wiring and radio mount', status: 'Needs rework' },
]
</script>

<template>
  <div class="w-[44rem] max-w-full">
    <ElfPrintPage label="Pit inspection report" page-numbers :pages="1">
      <template #header>
        <div class="flex items-baseline justify-between gap-4 border-b pb-2 text-sm">
          <span class="font-semibold">Novatron Robotics</span>
          <span class="text-muted-foreground">Pit inspection</span>
        </div>
      </template>
      <h1 class="text-2xl font-semibold">
        Pit inspection report
      </h1>
      <p class="mt-2 text-sm text-muted-foreground">
        Sample document, written for this page.
      </p>
      <table class="mt-6 w-full text-sm">
        <caption class="sr-only">
          Inspection results
        </caption>
        <thead>
          <tr class="border-b text-start">
            <th scope="col" class="py-2 text-start font-medium">
              Item
            </th>
            <th scope="col" class="py-2 text-start font-medium">
              Result
            </th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="row in rows" :key="row.item" class="border-b">
            <td class="py-2">
              {{ row.item }}
            </td>
            <td class="py-2">
              {{ row.status }}
            </td>
          </tr>
        </tbody>
      </table>
      <template #footer>
        Inspected before the first qualification match.
      </template>
    </ElfPrintPage>
  </div>
</template>
