<script setup lang="ts">
const stats = [
  { label: 'Rides logged', value: '128', note: '+12 this week', variant: 'success' },
  { label: 'Open tasks', value: '9', note: '3 overdue', variant: 'warning' },
  { label: 'Fleet health', value: '94%', note: 'Service check passed', variant: 'default' },
  { label: 'Failed uploads', value: '2', note: 'Retry needed', variant: 'destructive' },
] as const

const rides = [
  { id: 'R112', event: 'Riverside loop', result: 'Completed', variant: 'success', score: '42 km' },
  { id: 'R115', event: 'Hill climb', result: 'Cancelled', variant: 'destructive', score: '0 km' },
  { id: 'R119', event: 'Harbour road', result: 'Shortened', variant: 'secondary', score: '28 km' },
  { id: 'R123', event: 'Forest trail', result: 'Planned', variant: 'outline', score: '-' },
] as const

const search = ref('')
const filtered = computed(() =>
  rides.filter(m => `${m.id} ${m.event} ${m.result}`.toLowerCase().includes(search.value.toLowerCase())),
)
</script>

<template>
  <div class="flex flex-col gap-6">
    <div>
      <h1 class="text-2xl font-semibold">Dashboard</h1>
      <p class="text-sm text-muted-foreground">A realistic screen composed only of Elf components.</p>
    </div>

    <section aria-label="Key figures" class="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      <ElfCard v-for="s in stats" :key="s.label" class="gap-3 py-4">
        <ElfCardHeader>
          <ElfCardDescription>{{ s.label }}</ElfCardDescription>
          <ElfCardTitle class="text-3xl">{{ s.value }}</ElfCardTitle>
          <ElfCardAction><ElfBadge :variant="s.variant">{{ s.note }}</ElfBadge></ElfCardAction>
        </ElfCardHeader>
      </ElfCard>
    </section>

    <ElfCard>
      <ElfCardHeader>
        <ElfCardTitle>Recent rides</ElfCardTitle>
        <ElfCardDescription>Filter with the input; badges show the outcome.</ElfCardDescription>
        <ElfCardAction>
          <ElfButton as-child size="sm" variant="outline"><NuxtLink to="/members">Open roster</NuxtLink></ElfButton>
        </ElfCardAction>
      </ElfCardHeader>
      <ElfCardContent class="flex flex-col gap-4">
        <ElfInput v-model="search" type="search" placeholder="Filter rides" aria-label="Filter rides" />
        <ul class="divide-y rounded-lg border">
          <li v-for="m in filtered" :key="m.id" class="flex items-center justify-between gap-3 p-3">
            <div>
              <p class="font-medium">{{ m.id }}</p>
              <p class="text-sm text-muted-foreground">{{ m.event }}</p>
            </div>
            <div class="flex items-center gap-3">
              <span class="text-sm tabular-nums">{{ m.score }}</span>
              <ElfBadge :variant="m.variant">{{ m.result }}</ElfBadge>
            </div>
          </li>
          <li v-if="!filtered.length" class="p-3 text-sm text-muted-foreground">No rides found.</li>
        </ul>
      </ElfCardContent>
    </ElfCard>
  </div>
</template>
