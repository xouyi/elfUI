<script setup lang="ts">
import { ElfBadge, ElfTable, ElfTableBody, ElfTableCell, ElfTableFooter, ElfTableHead, ElfTableHeader, ElfTableRow } from '@xouyi/elfui'

const orders = [
  { id: 'B12', customer: 'Maple Street Cafe', score: 142, result: 'Shipped' },
  { id: 'B18', customer: 'Harbour Deli', score: 118, result: 'Pending' },
  { id: 'B24', customer: 'Oak Lane School', score: 131, result: 'Shipped' },
]
</script>

<template>
  <ElfTable caption="Wholesale orders" class="min-w-[28rem]">
    <ElfTableHeader>
      <ElfTableRow>
        <ElfTableHead>Order</ElfTableHead>
        <ElfTableHead>Customer</ElfTableHead>
        <ElfTableHead>Status</ElfTableHead>
        <ElfTableHead class="text-right">
          Loaves
        </ElfTableHead>
      </ElfTableRow>
    </ElfTableHeader>
    <ElfTableBody>
      <ElfTableRow v-for="m in orders" :key="m.id">
        <ElfTableCell class="font-medium">
          {{ m.id }}
        </ElfTableCell>
        <ElfTableCell>{{ m.customer }}</ElfTableCell>
        <ElfTableCell>
          <ElfBadge :variant="m.result === 'Shipped' ? 'success' : 'secondary'">
            {{ m.result }}
          </ElfBadge>
        </ElfTableCell>
        <ElfTableCell class="text-right tabular-nums">
          {{ m.score }}
        </ElfTableCell>
      </ElfTableRow>
    </ElfTableBody>
    <ElfTableFooter>
      <ElfTableRow>
        <ElfTableCell :colspan="3">
          Total loaves
        </ElfTableCell>
        <ElfTableCell class="text-right tabular-nums">
          391
        </ElfTableCell>
      </ElfTableRow>
    </ElfTableFooter>
  </ElfTable>
</template>
