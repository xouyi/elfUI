<script setup lang="ts">
import { Calendar, LayoutDashboard, Search, Users, Wrench } from '@lucide/vue'

const uid = useId()
const nav = [
  { label: 'Overview', icon: LayoutDashboard, active: true },
  { label: 'Schedule', icon: Calendar },
  { label: 'Bakers', icon: Users },
  { label: 'Ovens', icon: Wrench },
]
const stats = [
  { label: 'Orders today', value: '14', hint: 'of 62 this week' },
  { label: 'Average order', value: '71.3', hint: '+4.8 since Friday' },
  { label: 'Next pickup in', value: '07:42', hint: 'B15, counter 2' },
]
const rows = [
  { order: 'B12', channel: 'Online', total: '84', status: 'Collected', variant: 'success' },
  { order: 'B13', channel: 'Counter', total: '61', status: 'Cancelled', variant: 'destructive' },
  { order: 'B14', channel: 'Online', total: '77', status: 'Collected', variant: 'success' },
  { order: 'B15', channel: 'Counter', total: '-', status: 'Baking', variant: 'info' },
] as const
</script>

<template>
  <div class="@container grid min-w-0 bg-background text-foreground">
    <header class="flex items-center gap-3 border-b bg-card px-4 py-3">
      <span class="grid size-7 shrink-0 place-items-center rounded-md bg-primary font-display text-sm font-semibold text-primary-foreground" aria-hidden="true">C</span>
      <span class="font-display text-lg leading-none font-semibold">Crumb Lane</span>
      <div class="relative ml-auto hidden w-56 @md:block">
        <Search class="pointer-events-none absolute top-1/2 left-2.5 size-4 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
        <ElfInput size="sm" class="pl-8" placeholder="Search orders" aria-label="Search orders" />
      </div>
      <ElfBadge variant="secondary" class="ml-auto @md:ml-0">
        Saturday
      </ElfBadge>
    </header>
    <div class="grid @md:grid-cols-[11rem_minmax(0,1fr)]">
      <nav aria-label="Preview sections" class="hidden gap-1 border-r bg-card p-3 @md:grid @md:content-start">
        <ElfButton v-for="item in nav" :key="item.label" variant="ghost" size="sm" class="justify-start" :class="item.active ? 'bg-accent text-accent-foreground' : 'text-muted-foreground'" :aria-current="item.active ? 'page' : undefined">
          <component :is="item.icon" aria-hidden="true" />
          {{ item.label }}
        </ElfButton>
      </nav>
      <div class="grid min-w-0 content-start gap-6 p-4 @md:p-6">
        <div class="grid gap-1">
          <h3 class="font-display text-2xl leading-tight font-semibold text-balance @md:text-3xl">
            Saturday orders, counter 2
          </h3>
          <p class="max-w-prose text-sm text-muted-foreground">
            Order 15 is collected at 10:40. Pull the sourdough early and check the oven timers before the rush.
          </p>
        </div>

        <div class="grid gap-3 @lg:grid-cols-3">
          <ElfCard v-for="s in stats" :key="s.label" class="gap-1 py-4">
            <ElfCardContent class="grid gap-1">
              <p class="text-sm text-muted-foreground">
                {{ s.label }}
              </p>
              <p class="font-display text-3xl leading-none font-semibold tabular-nums">
                {{ s.value }}
              </p>
              <p class="text-xs text-muted-foreground tabular-nums">
                {{ s.hint }}
              </p>
            </ElfCardContent>
          </ElfCard>
        </div>

        <div class="grid gap-6 @xl:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
          <div class="min-w-0 border">
            <ElfTable caption="Recent orders" caption-hidden>
              <ElfTableHeader>
                <ElfTableRow>
                  <ElfTableHead>Order</ElfTableHead>
                  <ElfTableHead>Channel</ElfTableHead>
                  <ElfTableHead class="text-right">
                    Total
                  </ElfTableHead>
                  <ElfTableHead>Status</ElfTableHead>
                </ElfTableRow>
              </ElfTableHeader>
              <ElfTableBody>
                <ElfTableRow v-for="r in rows" :key="r.order">
                  <ElfTableCell class="font-mono">
                    {{ r.order }}
                  </ElfTableCell>
                  <ElfTableCell>{{ r.channel }}</ElfTableCell>
                  <ElfTableCell class="text-right tabular-nums">
                    {{ r.total }}
                  </ElfTableCell>
                  <ElfTableCell>
                    <ElfBadge :variant="r.variant">
                      {{ r.status }}
                    </ElfBadge>
                  </ElfTableCell>
                </ElfTableRow>
              </ElfTableBody>
            </ElfTable>
          </div>

          <form class="grid min-w-0 content-start gap-3" @submit.prevent>
            <div class="grid gap-2">
              <ElfLabel :for="`${uid}-baker`">
                Baker on shift
              </ElfLabel>
              <ElfInput :id="`${uid}-baker`" model-value="Amara" />
            </div>
            <div class="grid gap-2">
              <ElfLabel :for="`${uid}-note`">
                Kitchen note
              </ElfLabel>
              <ElfInput :id="`${uid}-note`" placeholder="Oven 2 runs hot" />
            </div>
            <div class="flex flex-wrap gap-2">
              <ElfButton type="submit">
                Save note
              </ElfButton>
              <ElfButton type="button" variant="outline">
                Cancel
              </ElfButton>
              <ElfButton type="button" variant="link">
                Open log
              </ElfButton>
            </div>
          </form>
        </div>

        <ElfAlert variant="warning" role="none">
          <ElfAlertTitle>Oven 3 is at 210 C</ElfAlertTitle>
          <ElfAlertDescription>Lower it before B15. Oven 1 is free.</ElfAlertDescription>
        </ElfAlert>

        <div class="relative isolate overflow-hidden p-5 @md:p-6">
          <div aria-hidden="true" class="absolute inset-0 -z-10 bg-linear-to-br from-primary via-accent to-success" />
          <div aria-hidden="true" class="absolute -top-8 -left-8 -z-10 size-40 rounded-full bg-warning opacity-80 blur-2xl" />
          <div aria-hidden="true" class="absolute -right-6 -bottom-10 -z-10 size-44 rounded-full bg-destructive opacity-70 blur-2xl" />
          <ElfCard glass class="w-full max-w-sm">
            <ElfCardHeader>
              <ElfCardTitle>Glass card</ElfCardTitle>
              <ElfCardDescription>Readable over any backdrop, in any theme.</ElfCardDescription>
            </ElfCardHeader>
            <ElfCardContent class="flex flex-wrap gap-2">
              <ElfBadge variant="info" glass>
                B15 baking
              </ElfBadge>
              <ElfBadge variant="success" glass>
                Health check passed
              </ElfBadge>
            </ElfCardContent>
          </ElfCard>
        </div>
      </div>
    </div>
  </div>
</template>
