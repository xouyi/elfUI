<script setup lang="ts">
import { Flag } from '@lucide/vue'
import { ElfButton, ElfLink, ElfTable, ElfTableBody, ElfTableCell, ElfTableHead, ElfTableHeader, ElfTableRow, ElfTooltip, ElfTooltipContent, ElfTooltipTrigger } from '@xouyi/elfui'
import { ref } from 'vue'

const orders = [
  { id: 'B12', customer: 'Maple Street Cafe', score: 142 },
  { id: 'B18', customer: 'Harbour Deli', score: 118 },
  { id: 'B24', customer: 'Oak Lane School', score: 131 },
]
const flagged = ref<string[]>([])

function toggleFlag(id: string) {
  flagged.value = flagged.value.includes(id) ? flagged.value.filter(f => f !== id) : [...flagged.value, id]
}

// The whole row is a larger click target for pointer users. The link stays the real control: keyboard and screen reader
// users reach it with Tab, and middle-click or "open in new tab" work on it.
function openFromRow(event: MouseEvent) {
  const target = event.target as HTMLElement
  if (target.closest('a, button, input, select, textarea, label'))
    return
  if (window.getSelection()?.toString())
    return
  const row = event.currentTarget as HTMLElement
  row.querySelector<HTMLAnchorElement>('[data-slot="link"]')?.click()
}
</script>

<template>
  <ElfTable caption="Wholesale orders" class="min-w-[24rem]">
    <ElfTableHeader>
      <ElfTableRow>
        <ElfTableHead>Order</ElfTableHead>
        <ElfTableHead>Customer</ElfTableHead>
        <ElfTableHead class="text-right">
          Loaves
        </ElfTableHead>
        <ElfTableHead class="w-12">
          <span class="sr-only">Actions</span>
        </ElfTableHead>
      </ElfTableRow>
    </ElfTableHeader>
    <ElfTableBody>
      <ElfTableRow v-for="m in orders" :key="m.id" class="cursor-pointer" @click="openFromRow">
        <ElfTableCell class="font-medium">
          <ElfLink :href="`#order-${m.id.toLowerCase()}`">Order {{ m.id }}</ElfLink>
        </ElfTableCell>
        <ElfTableCell>{{ m.customer }}</ElfTableCell>
        <ElfTableCell class="text-right tabular-nums">
          {{ m.score }}
        </ElfTableCell>
        <ElfTableCell>
          <ElfTooltip>
            <ElfTooltipTrigger as-child>
              <ElfButton
                variant="ghost"
                size="icon"
                :aria-label="`Flag order ${m.id} for the packing team`"
                :aria-pressed="flagged.includes(m.id)"
                @click="toggleFlag(m.id)"
              >
                <Flag aria-hidden="true" :class="flagged.includes(m.id) ? 'fill-current' : ''" />
              </ElfButton>
            </ElfTooltipTrigger>
            <ElfTooltipContent>
              Flag for the packing team
            </ElfTooltipContent>
          </ElfTooltip>
        </ElfTableCell>
      </ElfTableRow>
    </ElfTableBody>
  </ElfTable>
</template>
