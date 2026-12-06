<script setup lang="ts">
import { Check, Download } from '@lucide/vue'
import { invoices } from './data'

const props = defineProps<{ glass: boolean }>()

const usd = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' })
const dateFormat = new Intl.DateTimeFormat('en-US', { year: 'numeric', month: 'short', day: 'numeric', timeZone: 'UTC' })
const perks = ['Unlimited projects', '25 seats included', 'Priority support', 'Audit log, 12 months']
</script>

<template>
  <div class="grid gap-6">
    <ElfCard :glass="props.glass">
      <ElfCardHeader>
        <ElfCardTitle as="h2">
          Plan
        </ElfCardTitle>
        <ElfCardDescription>You are on the Team plan, billed monthly.</ElfCardDescription>
        <ElfCardAction>
          <ElfBadge variant="success">
            Active
          </ElfBadge>
        </ElfCardAction>
      </ElfCardHeader>
      <ElfCardContent class="grid gap-5 sm:grid-cols-2">
        <div class="grid gap-1">
          <p class="text-3xl font-bold tracking-tight">
            $99<span class="text-base font-normal text-muted-foreground"> / month</span>
          </p>
          <p class="text-sm text-muted-foreground">
            Next invoice on Dec 1, 2026.
          </p>
        </div>
        <ul class="grid gap-2 text-sm" role="list">
          <li v-for="p in perks" :key="p" class="flex items-center gap-2">
            <Check class="size-4 text-success-text" aria-hidden="true" /> {{ p }}
          </li>
        </ul>
      </ElfCardContent>
      <ElfCardFooter class="mt-6 flex-wrap gap-2">
        <ElfButton @click="toast.info('Plan changes are not part of this demo')">
          Change plan
        </ElfButton>
        <ElfButton variant="outline" @click="toast.info('Payment methods are not part of this demo')">
          Update payment method
        </ElfButton>
      </ElfCardFooter>
    </ElfCard>

    <ElfCard :glass="props.glass">
      <ElfCardHeader>
        <ElfCardTitle as="h2">
          Invoices
        </ElfCardTitle>
        <ElfCardDescription>Download receipts for your records.</ElfCardDescription>
      </ElfCardHeader>
      <ElfCardContent>
        <ElfTable caption="Invoices" caption-hidden class="min-w-[28rem]">
          <ElfTableHeader>
            <ElfTableRow>
              <ElfTableHead>Invoice</ElfTableHead>
              <ElfTableHead>Date</ElfTableHead>
              <ElfTableHead>Status</ElfTableHead>
              <ElfTableHead class="text-right">
                Amount
              </ElfTableHead>
              <ElfTableHead class="w-12">
                <span class="sr-only">Download</span>
              </ElfTableHead>
            </ElfTableRow>
          </ElfTableHeader>
          <ElfTableBody>
            <ElfTableRow v-for="inv in invoices" :key="inv.id">
              <ElfTableCell class="font-medium">
                {{ inv.id }}
              </ElfTableCell>
              <ElfTableCell>{{ dateFormat.format(new Date(`${inv.date}T00:00:00Z`)) }}</ElfTableCell>
              <ElfTableCell>
                <ElfBadge :variant="inv.status === 'Paid' ? 'success' : inv.status === 'Open' ? 'warning' : 'secondary'">
                  {{ inv.status }}
                </ElfBadge>
              </ElfTableCell>
              <ElfTableCell class="text-right tabular-nums">
                {{ usd.format(inv.amount) }}
              </ElfTableCell>
              <ElfTableCell>
                <ElfButton variant="ghost" size="icon" class="size-8" :aria-label="`Download ${inv.id}`" @click="toast.success(`${inv.id} downloaded`)">
                  <Download aria-hidden="true" />
                </ElfButton>
              </ElfTableCell>
            </ElfTableRow>
          </ElfTableBody>
        </ElfTable>
      </ElfCardContent>
    </ElfCard>
  </div>
</template>
