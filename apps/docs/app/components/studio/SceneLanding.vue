<!--
  The Persuade scene: one headline, one action and three different things to get, after the anti-slop guide.
  Only the order button glows.
-->
<script setup lang="ts">
const loaves = [
  { name: 'Country sourdough', note: 'Wheat and a little rye' },
  { name: 'Seeded tin loaf', note: 'Linseed and sunflower' },
  { name: 'Cardamom buns', note: 'Four in a box' },
]
</script>

<template>
  <div class="@container grid min-w-0 bg-background text-foreground">
    <header class="flex items-center gap-3 px-5 py-4 @xl:px-10">
      <span class="grid size-7 shrink-0 place-items-center rounded-md bg-primary font-display text-sm font-semibold text-primary-foreground" aria-hidden="true">C</span>
      <span class="font-display text-lg leading-none font-semibold">Crumb Lane</span>
    </header>

    <div class="grid justify-items-start gap-5 px-5 pt-6 pb-10 @xl:px-10 @xl:pt-10 @xl:pb-14">
      <h3 class="max-w-2xl font-display text-4xl leading-[1.05] font-semibold text-balance @xl:text-6xl">
        Order tonight, collect warm bread at seven
      </h3>
      <p class="max-w-prose text-lg text-pretty text-muted-foreground">
        We bake only what has been ordered, so your loaf leaves the oven the morning you pick it up.
      </p>
      <div class="flex flex-wrap items-center gap-x-5 gap-y-3">
        <ElfButton size="lg" glow>
          Order for tomorrow
        </ElfButton>
        <a href="#week" class="text-sm font-medium underline underline-offset-4" @click.prevent>See this week's bake</a>
      </div>
    </div>

    <ElfSeparator />

    <div class="grid gap-8 px-5 py-8 @xl:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] @xl:px-10 @xl:py-12">
      <ElfCard class="min-w-0">
        <ElfCardHeader>
          <ElfCardTitle>The Saturday box</ElfCardTitle>
          <ElfCardDescription>Packed with your name on it, ready at the counter.</ElfCardDescription>
        </ElfCardHeader>
        <ElfCardContent class="grid gap-3">
          <div v-for="loaf in loaves" :key="loaf.name" class="flex flex-wrap items-baseline justify-between gap-x-3">
            <span class="font-medium">{{ loaf.name }}</span>
            <span class="text-sm text-muted-foreground">{{ loaf.note }}</span>
          </div>
          <ElfBadge variant="secondary" class="justify-self-start">
            Order by Friday, 20:00
          </ElfBadge>
        </ElfCardContent>
      </ElfCard>

      <div class="grid content-center gap-5">
        <div class="grid gap-1">
          <h4 class="font-display text-xl font-semibold">
            Skip any week
          </h4>
          <p class="text-sm text-muted-foreground">
            Tell us by Thursday and nothing is baked or charged for you.
          </p>
        </div>
        <ElfSeparator />
        <div class="grid gap-1">
          <h4 class="font-display text-xl font-semibold">
            A note on keeping it
          </h4>
          <p class="text-sm text-muted-foreground">
            Every bag says how to store the loaf and how to bring the crust back on day three.
          </p>
        </div>
      </div>
    </div>

    <ElfSeparator />

    <footer class="flex flex-wrap justify-between gap-x-6 gap-y-1 px-5 py-4 text-sm text-muted-foreground @xl:px-10">
      <span>Crumb Lane, 14 Mill Street</span>
      <span>Tuesday to Saturday, 07:00 to 14:00</span>
    </footer>
  </div>
</template>
