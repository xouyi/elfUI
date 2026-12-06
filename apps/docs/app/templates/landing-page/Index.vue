<script setup lang="ts">
import { Check, CircleCheck, Menu } from '@lucide/vue'
import { computed, reactive, ref } from 'vue'
import { faqs, features, plans, productLinks, releases, resourceLinks } from './data'

const billing = ref('yearly')
const menuOpen = ref(false)

const price = computed(() => (plan: { monthly: number, yearly: number }) =>
  billing.value === 'yearly' ? plan.yearly : plan.monthly,
)

// The yearly discount, computed from the plans rather than written into the badge.
const yearlySaving = Math.max(...plans.filter(p => p.monthly).map(p => Math.floor((1 - p.yearly / p.monthly) * 100)))
const releaseDate = new Intl.DateTimeFormat('en-US', { month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC' })

const newsletter = reactive({ email: '', attempted: false, done: false })
const emailError = computed(() => (/^\S[^\s@]*@\S+\.\S+$/.test(newsletter.email) ? '' : 'Enter a valid email address.'))

function subscribe() {
  newsletter.attempted = true
  if (emailError.value) return
  newsletter.done = true
  toast('You are on the list', { description: `We will write to ${newsletter.email} once a month.` })
}

const mobileLinks = [
  { label: 'Features', href: '#features' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'Changelog', href: '#changelog' },
  { label: 'FAQ', href: '#faq' },
]
</script>

<template>
  <div class="min-h-dvh scroll-smooth bg-background text-foreground">
    <header class="sticky top-0 z-30 border-b bg-background/80 backdrop-blur">
      <div class="mx-auto flex h-16 max-w-6xl items-center gap-6 px-4 sm:px-6">
        <a href="#top" class="rounded-sm text-lg font-semibold tracking-tight outline-none focus-visible:ring-3 focus-visible:ring-ring/50">Relaywise</a>
        <ElfNavigationMenu class="hidden md:flex" aria-label="Main">
          <ElfNavigationMenuList>
            <ElfNavigationMenuItem>
              <ElfNavigationMenuTrigger>Product</ElfNavigationMenuTrigger>
              <ElfNavigationMenuContent>
                <ul class="grid w-72 gap-1 sm:w-[28rem] sm:grid-cols-2">
                  <li v-for="link in productLinks" :key="link.label">
                    <ElfNavigationMenuLink :href="link.href">
                      <span class="font-medium">{{ link.label }}</span>
                      <span class="text-muted-foreground">{{ link.description }}</span>
                    </ElfNavigationMenuLink>
                  </li>
                </ul>
              </ElfNavigationMenuContent>
            </ElfNavigationMenuItem>
            <ElfNavigationMenuItem>
              <ElfNavigationMenuTrigger>Resources</ElfNavigationMenuTrigger>
              <ElfNavigationMenuContent>
                <ul class="grid w-72 gap-1">
                  <li v-for="link in resourceLinks" :key="link.label">
                    <ElfNavigationMenuLink :href="link.href">
                      <span class="font-medium">{{ link.label }}</span>
                      <span class="text-muted-foreground">{{ link.description }}</span>
                    </ElfNavigationMenuLink>
                  </li>
                </ul>
              </ElfNavigationMenuContent>
            </ElfNavigationMenuItem>
            <ElfNavigationMenuItem>
              <ElfNavigationMenuLink href="#pricing" variant="trigger">
                Pricing
              </ElfNavigationMenuLink>
            </ElfNavigationMenuItem>
          </ElfNavigationMenuList>
        </ElfNavigationMenu>
        <div class="ml-auto flex items-center gap-2">
          <ElfButton as-child variant="ghost" class="hidden sm:inline-flex">
            <a href="#top">Sign in</a>
          </ElfButton>
          <ElfButton as-child>
            <a href="#pricing">Get started</a>
          </ElfButton>
          <ElfSheet v-model:open="menuOpen">
            <ElfSheetTrigger as-child>
              <ElfButton variant="outline" size="icon" class="md:hidden" aria-label="Open menu">
                <Menu aria-hidden="true" />
              </ElfButton>
            </ElfSheetTrigger>
            <ElfSheetContent side="right" size="sm">
              <ElfSheetHeader>
                <ElfSheetTitle>Menu</ElfSheetTitle>
                <ElfSheetDescription>Jump to a section of the page.</ElfSheetDescription>
              </ElfSheetHeader>
              <nav aria-label="Mobile">
                <ul class="grid gap-1">
                  <li v-for="link in mobileLinks" :key="link.href">
                    <a :href="link.href" class="block rounded-md px-3 py-2 text-sm font-medium outline-none hover:bg-accent hover:text-accent-foreground focus-visible:ring-3 focus-visible:ring-ring/50" @click="menuOpen = false">{{ link.label }}</a>
                  </li>
                </ul>
              </nav>
            </ElfSheetContent>
          </ElfSheet>
        </div>
      </div>
    </header>

    <main id="top" class="pb-24">
      <section class="border-b">
        <div class="mx-auto grid max-w-6xl gap-12 px-4 py-20 sm:px-6 lg:py-28">
          <div class="mx-auto grid max-w-3xl justify-items-center gap-6 text-center">
            <h1 class="text-4xl font-semibold tracking-tight text-balance sm:text-6xl">
              Know what your system is doing, <ElfGradientText>before your users do</ElfGradientText>
            </h1>
            <p class="max-w-2xl text-lg text-pretty text-muted-foreground">
              Relaywise turns raw events into traces, alerts and answers. Connect a source in minutes and give every engineer the same live picture.
            </p>
            <div class="flex flex-wrap justify-center gap-3">
              <ElfButton as-child size="lg" glow>
                <a href="#pricing">Start free</a>
              </ElfButton>
              <ElfButton as-child size="lg" variant="outline">
                <a href="#features">See what it does</a>
              </ElfButton>
            </div>
          </div>

          <ElfCard class="mx-auto w-full max-w-3xl gap-4" aria-label="Product preview">
            <ElfCardHeader>
              <ElfCardTitle as="h2">
                Checkout service, last 24 hours
              </ElfCardTitle>
              <ElfCardDescription>The three busiest pipelines, measured over the last 24 hours.</ElfCardDescription>
              <ElfCardAction>
                <ElfBadge variant="success">
                  Healthy
                </ElfBadge>
              </ElfCardAction>
            </ElfCardHeader>
            <ElfCardContent class="grid gap-4 sm:grid-cols-3">
              <div v-for="stat in [{ label: 'Throughput', value: 82, text: '41k events/s' }, { label: 'Error budget left', value: 94, text: '94%' }, { label: 'Queue depth', value: 23, text: '1.2k messages' }]" :key="stat.label" class="grid gap-2">
                <p class="text-sm text-muted-foreground">
                  {{ stat.label }}
                </p>
                <p class="text-xl font-semibold tabular-nums">
                  {{ stat.text }}
                </p>
                <ElfProgress :model-value="stat.value" :label="stat.label" size="sm" />
              </div>
            </ElfCardContent>
          </ElfCard>
        </div>
      </section>

      <section id="features" aria-labelledby="features-heading" class="scroll-mt-16 py-20">
        <div class="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-[minmax(0,20rem)_minmax(0,1fr)]">
          <div class="grid content-start gap-3">
            <h2 id="features-heading" class="text-3xl font-semibold tracking-tight text-balance">
              Tracing, alerts and pipelines in one place
            </h2>
            <p class="text-muted-foreground">
              So the engineer on call and the one who wrote the code look at the same facts.
            </p>
          </div>
          <ul class="grid gap-x-10 gap-y-8 sm:grid-cols-2">
            <li v-for="feature in features" :key="feature.title" class="grid grid-cols-[auto_minmax(0,1fr)] gap-x-3 gap-y-1">
              <component :is="feature.icon" class="mt-0.5 size-5 text-muted-foreground" aria-hidden="true" />
              <h3 class="font-semibold">
                {{ feature.title }}
              </h3>
              <p class="col-start-2 text-sm text-muted-foreground">
                {{ feature.description }}
              </p>
            </li>
          </ul>
        </div>
      </section>

      <section id="pricing" aria-labelledby="pricing-heading" class="scroll-mt-16 border-y py-20">
        <div class="mx-auto max-w-6xl px-4 sm:px-6">
          <div class="mx-auto mb-10 grid max-w-2xl justify-items-center gap-4 text-center">
            <h2 id="pricing-heading" class="text-3xl font-semibold tracking-tight sm:text-4xl">
              Pricing
            </h2>
            <ElfToggleGroup v-model="billing" type="single" variant="outline" aria-label="Billing period">
              <ElfToggleGroupItem value="monthly">
                Monthly
              </ElfToggleGroupItem>
              <ElfToggleGroupItem value="yearly">
                Yearly <ElfBadge variant="success" class="ml-1">
                  Save up to {{ yearlySaving }}%
                </ElfBadge>
              </ElfToggleGroupItem>
            </ElfToggleGroup>
          </div>
          <ul class="grid gap-4 lg:grid-cols-3">
            <li v-for="plan in plans" :key="plan.id">
              <ElfCard class="h-full" :class="plan.featured && 'border-primary ring-1 ring-primary'">
                <ElfCardHeader>
                  <ElfCardTitle as="h3">
                    {{ plan.name }}
                  </ElfCardTitle>
                  <ElfCardDescription>{{ plan.tagline }}</ElfCardDescription>
                </ElfCardHeader>
                <ElfCardContent class="grid gap-5">
                  <p class="flex items-baseline gap-1">
                    <span class="text-4xl font-semibold tabular-nums">${{ price(plan) }}</span>
                    <span class="text-sm text-muted-foreground">{{ plan.monthly ? `per month, billed ${billing}` : 'free forever' }}</span>
                  </p>
                  <ul class="grid gap-2 text-sm">
                    <li v-for="item in plan.features" :key="item" class="flex gap-2">
                      <Check class="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
                      {{ item }}
                    </li>
                  </ul>
                </ElfCardContent>
                <ElfCardFooter class="mt-auto">
                  <ElfButton class="w-full" :variant="plan.featured ? 'default' : 'outline'">
                    {{ plan.cta }}
                  </ElfButton>
                </ElfCardFooter>
              </ElfCard>
            </li>
          </ul>
        </div>
      </section>

      <section id="changelog" aria-labelledby="changelog-heading" class="scroll-mt-16 py-20">
        <div class="mx-auto max-w-5xl px-4 sm:px-6">
          <h2 id="changelog-heading" class="mb-10 text-3xl font-semibold tracking-tight sm:text-4xl">
            Recently shipped
          </h2>
          <ElfCarousel label="Recent releases" :opts="{ align: 'start' }" class="px-0 sm:px-2">
            <ElfCarouselContent>
              <ElfCarouselItem v-for="r in releases" :key="r.version" class="md:basis-1/2">
                <article class="flex h-full flex-col gap-3 rounded-lg border bg-card p-6 text-card-foreground">
                  <p class="text-sm text-muted-foreground">
                    Version {{ r.version }}, <time :datetime="r.date">{{ releaseDate.format(new Date(`${r.date}T00:00:00Z`)) }}</time>
                  </p>
                  <h3 class="text-lg font-semibold">
                    {{ r.title }}
                  </h3>
                  <ul class="grid list-disc gap-1 pl-5 text-sm text-muted-foreground">
                    <li v-for="n in r.notes" :key="n">
                      {{ n }}
                    </li>
                  </ul>
                </article>
              </ElfCarouselItem>
            </ElfCarouselContent>
            <ElfCarouselPrevious />
            <ElfCarouselNext />
            <ElfCarouselDots />
          </ElfCarousel>
        </div>
      </section>

      <section id="faq" aria-labelledby="faq-heading" class="scroll-mt-16 border-t py-20">
        <div class="mx-auto max-w-2xl px-4 sm:px-6">
          <h2 id="faq-heading" class="mb-8 text-center text-3xl font-semibold tracking-tight sm:text-4xl">
            Frequently asked questions
          </h2>
          <ElfAccordion type="single" collapsible default-value="trial">
            <ElfAccordionItem v-for="item in faqs" :key="item.value" :value="item.value">
              <ElfAccordionTrigger>{{ item.question }}</ElfAccordionTrigger>
              <ElfAccordionContent>{{ item.answer }}</ElfAccordionContent>
            </ElfAccordionItem>
          </ElfAccordion>
        </div>
      </section>

      <section aria-labelledby="newsletter-heading" class="mx-auto max-w-6xl px-4 sm:px-6">
        <div class="rounded-xl border bg-card p-8 text-card-foreground sm:p-12">
          <div class="grid items-center gap-8 lg:grid-cols-2">
            <div class="grid gap-2">
              <h2 id="newsletter-heading" class="text-2xl font-semibold tracking-tight sm:text-3xl">
                Get the monthly field notes
              </h2>
              <p class="text-muted-foreground">
                One email a month with release notes, incident write-ups and tips from our engineers. No spam.
              </p>
            </div>
            <p v-if="newsletter.done" role="status" class="flex items-center gap-2 font-medium">
              <CircleCheck class="size-5 text-primary" aria-hidden="true" /> Thanks, you are subscribed.
            </p>
            <form v-else class="grid gap-3 sm:grid-cols-[1fr_auto] sm:items-start" novalidate @submit.prevent="subscribe">
              <ElfField label="Email address" required :error="newsletter.attempted ? emailError : ''">
                <ElfFieldControl>
                  <ElfInput v-model="newsletter.email" type="email" autocomplete="email" placeholder="you@company.com" />
                </ElfFieldControl>
              </ElfField>
              <ElfButton type="submit" class="sm:mt-[1.625rem]">
                Subscribe
              </ElfButton>
            </form>
          </div>
        </div>
      </section>
    </main>

    <footer class="border-t">
      <div class="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-8 text-sm sm:px-6">
        <p class="text-muted-foreground">
          &copy; 2026 Relaywise
        </p>
        <nav aria-label="Footer">
          <ul class="flex flex-wrap gap-x-5 gap-y-2">
            <li v-for="link in mobileLinks" :key="link.href">
              <a :href="link.href" class="rounded-sm text-muted-foreground outline-none hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50">{{ link.label }}</a>
            </li>
          </ul>
        </nav>
      </div>
    </footer>
  </div>
</template>
