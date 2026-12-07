<script setup lang="ts">
import type { DataTableColumn, DataTablePagination, DataTableRow, DataTableSorting } from '@xouyi/elfui'
import type { Order, OrderStatus } from './data'
import { CircleCheck, Download, Eye, MoreHorizontal, Receipt, RotateCcw } from '@lucide/vue'
import { createDataTableColumnHelper } from '@xouyi/elfui'
import { activity, channels, orders, revenue, today } from './data'

// This screen answers one question: which orders need someone to act now? The action queue is the page; the month's
// figures and the charts are context underneath it.

const usd = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 })
const count = new Intl.NumberFormat('en-US')
const dateFormat = new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric', timeZone: 'UTC' })
const timeFormat = new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit', timeZone: 'UTC' })

const data = ref<Order[]>([...orders])
const reminded = ref<string[]>([])

// ---------- Action queue: failed payments first, then the oldest pending orders ----------
const daysWaiting = (order: Order) => Math.round((Date.parse(`${today}T00:00:00Z`) - Date.parse(`${order.date}T00:00:00Z`)) / 86_400_000)
const queue = computed(() => data.value
  .filter(o => o.status === 'Failed' || o.status === 'Pending')
  .sort((a, b) => (a.status === b.status ? a.date.localeCompare(b.date) : a.status === 'Failed' ? -1 : 1)))
const atStake = computed(() => queue.value.reduce((sum, o) => sum + o.amount, 0))

function setStatus(order: Order, status: OrderStatus) {
  data.value = data.value.map(o => (o.id === order.id ? { ...o, status } : o))
}
function retry(order: Order) {
  setStatus(order, 'Paid')
  toast.success(`${order.id} paid`, { description: `The retry charged ${usd.format(order.amount)} to ${order.customer}.` })
}
function remind(order: Order) {
  reminded.value = [...reminded.value, order.id]
  toast(`Reminder sent to ${order.customer}`, { description: `About ${order.id}, ${usd.format(order.amount)}.` })
}
function markPaid(order: Order) {
  setStatus(order, 'Paid')
  toast.success(`${order.id} marked as paid`)
}

// ---------- This month, compared with last month (both from the monthly series) ----------
const [prev, last] = revenue.slice(-2) as [typeof revenue[number], typeof revenue[number]]
function change(now: number, before: number, unit: 'percent' | 'points') {
  const diff = unit === 'percent' ? ((now - before) / before) * 100 : now - before
  const direction = diff > 0.05 ? 'up' as const : diff < -0.05 ? 'down' as const : 'flat' as const
  const text = `${diff > 0 ? '+' : ''}${diff.toFixed(1)}${unit === 'percent' ? '%' : ' pts'}`
  const spoken = direction === 'flat' ? 'no change vs October' : `${direction} ${Math.abs(diff).toFixed(1)} ${unit} vs October`
  return { text, direction, spoken }
}
const refundRate = (m: typeof revenue[number]) => (m.refunds / m.revenue) * 100
const stats = [
  { label: 'Revenue in November', value: usd.format(last.revenue), ...change(last.revenue, prev.revenue, 'percent'), variant: 'default' as const },
  { label: 'Orders in November', value: count.format(last.orders), ...change(last.orders, prev.orders, 'percent'), variant: 'default' as const },
  { label: 'Refund rate in November', value: `${refundRate(last).toFixed(1)}%`, ...change(refundRate(last), refundRate(prev), 'points'), variant: 'default' as const },
]

const revenueConfig = { revenue: { label: 'Revenue' }, refunds: { label: 'Refunds' } }
const channelConfig = { orders: { label: 'Orders' } }
const topChannels = [...channels].sort((a, b) => b.orders - a.orders)

// ---------- All orders ----------
const filter = ref<string>('all')
const sorting = ref<DataTableSorting>([{ id: 'date', desc: true }])
const pagination = ref<DataTablePagination>({ pageIndex: 0, pageSize: 6 })
const search = ref('')
const visible = computed(() => (filter.value && filter.value !== 'all' ? data.value.filter(o => o.status === filter.value) : data.value))
const statusVariant: Record<OrderStatus, 'success' | 'warning' | 'destructive' | 'secondary'> = { Paid: 'success', Pending: 'warning', Failed: 'destructive', Refunded: 'secondary' }

// The cell slots type `row` as unknown; this reads the record behind it.
const orderOf = (row: unknown) => (row as DataTableRow<Order>).original

const col = createDataTableColumnHelper<Order>()
const columns: DataTableColumn<Order>[] = [
  col.accessor('status', { header: 'Status' }),
  col.accessor('id', { header: 'Order' }),
  col.accessor('customer', { header: 'Customer' }),
  col.accessor('amount', { header: 'Amount' }),
  col.accessor('product', { header: 'Product' }),
  col.accessor('date', { header: 'Date' }),
  col.display({ id: 'actions', header: 'Actions', enableSorting: false }),
]

function refund(order: Order) {
  setStatus(order, 'Refunded')
  toast.success(`${order.id} refunded`, { description: `${usd.format(order.amount)} returned to ${order.customer}.` })
}
function clearTableFilters() {
  filter.value = 'all'
  search.value = ''
}

watch(filter, () => {
  pagination.value = { ...pagination.value, pageIndex: 0 }
})
</script>

<template>
  <div class="grid gap-8">
    <div class="flex flex-wrap items-end justify-between gap-3">
      <div class="grid gap-1">
        <h1 class="text-2xl font-bold tracking-tight">
          Orders that need action
        </h1>
        <p class="text-sm text-muted-foreground" aria-live="polite">
          <template v-if="queue.length">
            {{ queue.length }} {{ queue.length === 1 ? 'order is' : 'orders are' }} waiting on the team, {{ usd.format(atStake) }} in total. Failed payments first, then the oldest.
          </template>
          <template v-else>
            No order is waiting on the team.
          </template>
        </p>
      </div>
      <ElfButton variant="outline" @click="toast.success('Report exported', { description: 'elfstream-november.csv is ready.' })">
        <Download aria-hidden="true" /> Export November
      </ElfButton>
    </div>

    <section aria-labelledby="queue-heading" class="grid gap-3">
      <h2 id="queue-heading" class="sr-only">
        Action queue
      </h2>
      <ul v-if="queue.length" class="divide-y rounded-lg border bg-card text-card-foreground" role="list">
        <li v-for="o in queue" :key="o.id" class="grid gap-3 p-4 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-center sm:gap-6">
          <div class="grid min-w-0 gap-1">
            <p class="flex flex-wrap items-center gap-x-2 gap-y-1">
              <ElfBadge :variant="statusVariant[o.status]">
                {{ o.status }}
              </ElfBadge>
              <span class="font-semibold">{{ o.issue }}</span>
            </p>
            <p class="text-sm text-muted-foreground">
              <span class="font-medium text-foreground tabular-nums">{{ usd.format(o.amount) }}</span>
              from {{ o.customer }} for {{ o.product }} ({{ o.id }}).
              Waiting {{ daysWaiting(o) }} {{ daysWaiting(o) === 1 ? 'day' : 'days' }}.
              <template v-if="reminded.includes(o.id)">
                Reminder sent today.
              </template>
            </p>
          </div>
          <div class="flex flex-wrap gap-2">
            <template v-if="o.status === 'Failed'">
              <ElfButton size="sm" variant="outline" @click="retry(o)">
                Retry charge <span class="sr-only">for {{ o.id }}</span>
              </ElfButton>
            </template>
            <template v-else>
              <ElfButton size="sm" variant="outline" :disabled="reminded.includes(o.id)" @click="remind(o)">
                {{ reminded.includes(o.id) ? 'Reminded' : 'Send reminder' }} <span class="sr-only">for {{ o.id }}</span>
              </ElfButton>
              <ElfButton size="sm" variant="ghost" @click="markPaid(o)">
                Mark paid <span class="sr-only">{{ o.id }}</span>
              </ElfButton>
            </template>
          </div>
        </li>
      </ul>
      <ElfEmpty v-else class="bg-card">
        <ElfEmptyHeader>
          <ElfEmptyMedia variant="icon">
            <CircleCheck aria-hidden="true" />
          </ElfEmptyMedia>
          <ElfEmptyTitle>Nothing needs action</ElfEmptyTitle>
          <ElfEmptyDescription>Every order is paid or refunded. Failed and pending payments show up here as they arrive.</ElfEmptyDescription>
        </ElfEmptyHeader>
        <ElfEmptyContent>
          <ElfButton variant="outline" as-child>
            <a href="#all-orders-heading">Review all orders</a>
          </ElfButton>
        </ElfEmptyContent>
      </ElfEmpty>
    </section>

    <div class="grid gap-6 xl:grid-cols-[minmax(0,1fr)_20rem]">
      <section aria-labelledby="all-orders-heading" class="grid min-w-0 content-start gap-3">
        <div class="flex flex-wrap items-center justify-between gap-3">
          <h2 id="all-orders-heading" class="scroll-mt-20 text-lg font-semibold">
            All orders
          </h2>
          <ElfToggleGroup v-model="filter" class="flex-wrap justify-start" type="single" variant="outline" size="sm" aria-label="Filter orders by status">
            <ElfToggleGroupItem value="all">
              All
            </ElfToggleGroupItem>
            <ElfToggleGroupItem v-for="s in ['Failed', 'Pending', 'Paid', 'Refunded']" :key="s" :value="s">
              {{ s }}
            </ElfToggleGroupItem>
          </ElfToggleGroup>
        </div>
        <ElfDataTable
          v-model:sorting="sorting"
          v-model:pagination="pagination"
          v-model:global-filter="search"
          caption="Order list"
          caption-hidden
          :columns="columns"
          :data="visible"
          row-key="id"
          searchable
        >
          <template #cell-status="{ value }">
            <ElfBadge :variant="statusVariant[value as OrderStatus]">
              {{ value }}
            </ElfBadge>
          </template>
          <template #cell-amount="{ value }">
            <span class="tabular-nums">{{ usd.format(Number(value)) }}</span>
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
                <ElfDropdownMenuItem :disabled="orderOf(row).status !== 'Paid'" @select="toast.success('Invoice downloaded')">
                  <Receipt /> Download invoice
                </ElfDropdownMenuItem>
                <ElfDropdownMenuSeparator />
                <ElfDropdownMenuItem :disabled="orderOf(row).status !== 'Paid'" @select="refund(orderOf(row))">
                  <RotateCcw /> Refund
                </ElfDropdownMenuItem>
              </ElfDropdownMenuContent>
            </ElfDropdownMenu>
          </template>
          <template #empty>
            <ElfEmpty class="border-0">
              <ElfEmptyHeader>
                <ElfEmptyTitle>No orders match</ElfEmptyTitle>
                <ElfEmptyDescription>Nothing fits this status and search together.</ElfEmptyDescription>
              </ElfEmptyHeader>
              <ElfEmptyContent>
                <ElfButton variant="outline" size="sm" @click="clearTableFilters">
                  Show all orders
                </ElfButton>
              </ElfEmptyContent>
            </ElfEmpty>
          </template>
        </ElfDataTable>
      </section>

      <aside aria-label="November at a glance" class="grid content-start gap-3">
        <h2 class="text-lg font-semibold">
          November at a glance
        </h2>
        <ElfStatCard
          v-for="s in stats"
          :key="s.label"
          :label="s.label"
          :value="s.value"
          :trend="s.text"
          :trend-direction="s.direction"
          :trend-label="s.spoken"
          hint="vs October"
          :variant="s.variant"
          class="gap-1 py-4 [&_[data-slot=stat-card-value]]:text-2xl"
        />
      </aside>
    </div>

    <section aria-labelledby="trends-heading" class="grid gap-4">
      <h2 id="trends-heading" class="text-lg font-semibold">
        Trends
      </h2>
      <div class="grid gap-4 xl:grid-cols-3">
        <ElfCard class="min-w-0 xl:col-span-2">
          <ElfCardHeader>
            <ElfCardTitle as="h3">
              Is revenue still growing, and are refunds keeping pace?
            </ElfCardTitle>
            <ElfCardDescription>Monthly revenue and refunds in US dollars, June to November.</ElfCardDescription>
          </ElfCardHeader>
          <ElfCardContent>
            <ElfAreaChart
              :data="revenue"
              index="month"
              :categories="['revenue', 'refunds']"
              :config="revenueConfig"
              :height="240"
              index-label="Month"
              title="Revenue and refunds by month, June to November"
              :description="`Revenue grew from ${usd.format(revenue[0]!.revenue)} in June to ${usd.format(last.revenue)} in November; refunds stayed between ${usd.format(Math.min(...revenue.map(r => r.refunds)))} and ${usd.format(Math.max(...revenue.map(r => r.refunds)))}.`"
              :y-formatter="(v: number) => usd.format(v)"
              curve="monotone"
              class="border-0 p-0 shadow-none"
            />
          </ElfCardContent>
        </ElfCard>
        <ElfCard class="min-w-0">
          <ElfCardHeader>
            <ElfCardTitle as="h3">
              Where did November's orders come from?
            </ElfCardTitle>
            <ElfCardDescription>{{ count.format(last.orders) }} orders by first-touch channel.</ElfCardDescription>
          </ElfCardHeader>
          <ElfCardContent>
            <ElfBarChart
              :data="channels"
              index="channel"
              :categories="['orders']"
              :config="channelConfig"
              :height="240"
              index-label="Channel"
              title="November orders by channel"
              :description="`${topChannels[0]!.channel} and ${topChannels[1]!.channel} brought in the most orders.`"
              class="border-0 p-0 shadow-none"
            />
          </ElfCardContent>
        </ElfCard>
      </div>
    </section>

    <section aria-labelledby="activity-heading" class="grid gap-3">
      <h2 id="activity-heading" class="text-lg font-semibold">
        Recent activity
      </h2>
      <ElfCard>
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
