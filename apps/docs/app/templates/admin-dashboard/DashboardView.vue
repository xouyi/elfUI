<script setup lang="ts">
import type { DataTableColumn, DataTableRow, DataTablePagination, DataTableSorting } from '@xouyi/elfui'
import type { Order, OrderStatus } from './data'
import { Download, Eye, MoreHorizontal, Receipt, RotateCcw } from '@lucide/vue'
import { createDataTableColumnHelper } from '@xouyi/elfui'
import { activity, channels, orders, plans, revenue } from './data'

const usd = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 })
const dateFormat = new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric', timeZone: 'UTC' })

const timeFormat = new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit', timeZone: 'UTC' })

const stats = [
  { label: 'Revenue', value: '$33,700', trend: '+14.9%', direction: 'up' as const, label2: 'up 14.9 percent since last month', hint: 'vs. October', variant: 'success' as const },
  { label: 'Orders', value: '1,267', trend: '+8.2%', direction: 'up' as const, label2: 'up 8.2 percent since last month', hint: 'vs. October', variant: 'default' as const },
  { label: 'New customers', value: '312', trend: '+3.1%', direction: 'up' as const, label2: 'up 3.1 percent since last month', hint: 'vs. October', variant: 'default' as const },
  { label: 'Refund rate', value: '2.4%', trend: '+0.6%', direction: 'up' as const, label2: 'up 0.6 percent since last month', hint: 'vs. October', variant: 'warning' as const },
]

const revenueConfig = { revenue: { label: 'Revenue' }, refunds: { label: 'Refunds' } }
const channelConfig = { orders: { label: 'Orders' } }

const filter = ref<string>('all')
const sorting = ref<DataTableSorting>([{ id: 'date', desc: true }])
const pagination = ref<DataTablePagination>({ pageIndex: 0, pageSize: 6 })
const search = ref('')

const data = ref<Order[]>([...orders])
const visible = computed(() => (filter.value && filter.value !== 'all' ? data.value.filter(o => o.status === filter.value) : data.value))

const statusVariant: Record<OrderStatus, 'success' | 'warning' | 'secondary'> = { Paid: 'success', Pending: 'warning', Refunded: 'secondary' }

// The cell slots type `row` as unknown; this reads the record behind it.
const orderOf = (row: unknown) => (row as DataTableRow<Order>).original

const col = createDataTableColumnHelper<Order>()
const columns: DataTableColumn<Order>[] = [
  col.accessor('id', { header: 'Order' }),
  col.accessor('customer', { header: 'Customer' }),
  col.accessor('product', { header: 'Product' }),
  col.accessor('amount', { header: 'Amount' }),
  col.accessor('status', { header: 'Status' }),
  col.accessor('date', { header: 'Date' }),
  col.display({ id: 'actions', header: 'Actions', enableSorting: false }),
]

function refund(order: Order) {
  data.value = data.value.map(o => (o.id === order.id ? { ...o, status: 'Refunded' } : o))
  toast.success(`${order.id} refunded`, { description: `${usd.format(order.amount)} returned to ${order.customer}.` })
}

watch(filter, () => {
  pagination.value = { ...pagination.value, pageIndex: 0 }
})
</script>

<template>
  <div class="grid gap-6">
    <div class="flex flex-wrap items-end justify-between gap-3">
      <div class="grid gap-1">
        <h1 class="text-2xl font-bold tracking-tight">
          Dashboard
        </h1>
        <p class="text-sm text-muted-foreground">
          How Elfstream performed in the last six months.
        </p>
      </div>
      <ElfButton variant="outline" @click="toast.success('Report exported', { description: 'elfstream-november.csv is ready.' })">
        <Download aria-hidden="true" /> Export report
      </ElfButton>
    </div>

    <section aria-label="Key metrics" class="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      <ElfStatCard
        v-for="s in stats"
        :key="s.label"
        :label="s.label"
        :value="s.value"
        :trend="s.trend"
        :trend-direction="s.direction"
        :trend-label="s.label2"
        :hint="s.hint"
        :variant="s.variant"
      />
    </section>

    <section aria-label="Charts" class="grid gap-4 xl:grid-cols-3">
      <ElfCard class="xl:col-span-2">
        <ElfCardHeader>
          <ElfCardTitle as="h2">
            Revenue
          </ElfCardTitle>
          <ElfCardDescription>Monthly revenue and refunds in US dollars.</ElfCardDescription>
        </ElfCardHeader>
        <ElfCardContent>
          <ElfAreaChart
            :data="revenue"
            index="month"
            :categories="['revenue', 'refunds']"
            :config="revenueConfig"
            :height="260"
            index-label="Month"
            title="Revenue and refunds by month"
            description="Revenue grew from 18,200 to 33,700 dollars between June and November."
            :y-formatter="(v: number) => usd.format(v)"
            curve="monotone"
            class="border-0 p-0 shadow-none"
          />
        </ElfCardContent>
      </ElfCard>
      <ElfCard>
        <ElfCardHeader>
          <ElfCardTitle as="h2">
            Customers by plan
          </ElfCardTitle>
          <ElfCardDescription>2,314 active customers.</ElfCardDescription>
        </ElfCardHeader>
        <ElfCardContent>
          <ElfDonutChart
            :data="plans"
            index="plan"
            :categories="['customers']"
            index-label="Plan"
            center-label="2,314"
            center-sub-label="customers"
            :height="240"
            title="Customers by plan"
            description="Starter is the largest plan with 1,240 customers."
            class="border-0 p-0 shadow-none"
          />
        </ElfCardContent>
      </ElfCard>
    </section>

    <section class="grid gap-4 xl:grid-cols-3" aria-label="Orders and activity">
      <ElfCard class="min-w-0 xl:col-span-3">
        <ElfCardHeader>
          <ElfCardTitle as="h2">
            Recent orders
          </ElfCardTitle>
          <ElfCardDescription>Search, sort and filter the latest orders.</ElfCardDescription>
        </ElfCardHeader>
        <ElfCardContent>
          <ElfToggleGroup v-model="filter" class="mb-4 flex-wrap justify-start" type="single" variant="outline" size="sm" aria-label="Filter orders by status">
            <ElfToggleGroupItem value="all">
              All
            </ElfToggleGroupItem>
            <ElfToggleGroupItem value="Paid">
              Paid
            </ElfToggleGroupItem>
            <ElfToggleGroupItem value="Pending">
              Pending
            </ElfToggleGroupItem>
            <ElfToggleGroupItem value="Refunded">
              Refunded
            </ElfToggleGroupItem>
          </ElfToggleGroup>
          <ElfDataTable
            v-model:sorting="sorting"
            v-model:pagination="pagination"
            v-model:global-filter="search"
            caption="Recent orders"
            caption-hidden
            :columns="columns"
            :data="visible"
            row-key="id"
            searchable
          >
            <template #cell-amount="{ value }">
              <span class="tabular-nums">{{ usd.format(Number(value)) }}</span>
            </template>
            <template #cell-status="{ value }">
              <ElfBadge :variant="statusVariant[value as OrderStatus]">
                {{ value }}
              </ElfBadge>
            </template>
            <template #cell-date="{ value }">
              {{ dateFormat.format(new Date(`${value}T00:00:00Z`)) }}
            </template>
            <template #cell-actions="{ row }">
              <ElfDropdownMenu>
                <ElfDropdownMenuTrigger as-child>
                  <ElfButton variant="ghost" size="icon" class="size-8" :aria-label="`Actions for ${orderOf(row).id}`">
                    <MoreHorizontal aria-hidden="true" />
                  </ElfButton>
                </ElfDropdownMenuTrigger>
                <ElfDropdownMenuContent align="end">
                  <ElfDropdownMenuItem @select="toast.info(`Opened ${orderOf(row).id}`)">
                    <Eye /> View order
                  </ElfDropdownMenuItem>
                  <ElfDropdownMenuItem @select="toast.success('Invoice downloaded')">
                    <Receipt /> Download invoice
                  </ElfDropdownMenuItem>
                  <ElfDropdownMenuSeparator />
                  <ElfDropdownMenuItem :disabled="orderOf(row).status === 'Refunded'" @select="refund(orderOf(row))">
                    <RotateCcw /> Refund
                  </ElfDropdownMenuItem>
                </ElfDropdownMenuContent>
              </ElfDropdownMenu>
            </template>
          </ElfDataTable>
        </ElfCardContent>
      </ElfCard>

      <ElfCard class="xl:col-span-2">
        <ElfCardHeader>
          <ElfCardTitle as="h2">
            Orders by channel
          </ElfCardTitle>
          <ElfCardDescription>Where this month's orders came from.</ElfCardDescription>
        </ElfCardHeader>
        <ElfCardContent>
          <ElfBarChart
            :data="channels"
            index="channel"
            :categories="['orders']"
            :config="channelConfig"
            :height="340"
            index-label="Channel"
            title="Orders by channel"
            description="Direct and search bring in most orders."
            class="border-0 p-0 shadow-none"
          />
        </ElfCardContent>
      </ElfCard>

      <ElfCard>
        <ElfCardHeader>
          <ElfCardTitle as="h2">
            Activity
          </ElfCardTitle>
          <ElfCardDescription>What happened in the last days.</ElfCardDescription>
        </ElfCardHeader>
        <ElfCardContent>
          <ElfTimeline aria-label="Recent activity">
            <ElfTimelineItem v-for="item in activity" :key="item.id">
              <ElfTimelineMarker :variant="item.variant" />
              <ElfTimelineConnector />
              <ElfTimelineContent class="pb-5">
                <ElfTimelineTitle>{{ item.title }}</ElfTimelineTitle>
                <ElfTimelineTime :datetime="item.datetime" class="block text-xs text-muted-foreground">
                  {{ timeFormat.format(new Date(`${item.datetime}:00Z`)) }}
                </ElfTimelineTime>
                <p class="mt-1 text-muted-foreground">
                  {{ item.text }}
                </p>
              </ElfTimelineContent>
            </ElfTimelineItem>
          </ElfTimeline>
        </ElfCardContent>
      </ElfCard>
    </section>
  </div>
</template>
