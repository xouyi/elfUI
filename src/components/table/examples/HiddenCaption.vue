<script setup lang="ts">
import { ElfTable, ElfTableBody, ElfTableCell, ElfTableHead, ElfTableHeader, ElfTableRow } from '@xouyi/elfui'
</script>

<template>
  <div class="grid gap-2">
    <h3 class="text-sm font-medium">
      Fridge log
    </h3>
    <ElfTable caption="Fridge log" caption-hidden>
      <ElfTableHeader>
        <ElfTableRow>
          <ElfTableHead>Fridge</ElfTableHead>
          <ElfTableHead class="text-right">
            Temperature
          </ElfTableHead>
        </ElfTableRow>
      </ElfTableHeader>
      <ElfTableBody>
        <ElfTableRow selected>
          <ElfTableCell>F-01</ElfTableCell>
          <ElfTableCell class="text-right tabular-nums">
            3.4 °C
          </ElfTableCell>
        </ElfTableRow>
        <ElfTableRow>
          <ElfTableCell>F-02</ElfTableCell>
          <ElfTableCell class="text-right tabular-nums">
            4.1 °C
          </ElfTableCell>
        </ElfTableRow>
      </ElfTableBody>
    </ElfTable>
  </div>
</template>
