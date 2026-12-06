<script setup lang="ts">
import { ArrowRight, Check, CircleCheck, Menu, Play } from '@lucide/vue'
import { computed, reactive, ref } from 'vue'
import { faqs, features, footerColumns, logos, plans, productLinks, resourceLinks, testimonials } from './data'

const billing = ref('yearly')
const menuOpen = ref(false)

const price = computed(() => (plan: { monthly: number, yearly: number }) =>
  billing.value === 'yearly' ? plan.yearly : plan.monthly,
)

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
  { label: 'Customers', href: '#testimonials' },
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
      <section class="relative overflow-hidden border-b">
        <div class="pointer-events-none absolute inset-0 bg-radial-[at_50%_0%] from-primary/25 via-transparent to-transparent" aria-hidden="true" />
        <div class="relative mx-auto grid max-w-6xl gap-12 px-4 py-20 sm:px-6 lg:py-28">
          <div class="mx-auto grid max-w-3xl justify-items-center gap-6 text-center">
            <ElfBadge variant="outline" glass>
              New: pipelines as code
            </ElfBadge>
            <h1 class="text-4xl font-semibold tracking-tight text-balance sm:text-6xl">
              Know what your system is doing, <ElfGradientText>before your users do</ElfGradientText>
            </h1>
            <p class="max-w-2xl text-lg text-pretty text-muted-foreground">
              Relaywise turns raw events into traces, alerts and answers. Connect a source in minutes and give every engineer the same live picture.
            </p>
            <div class="flex flex-wrap justify-center gap-3">
              <ElfButton as-child size="lg" glow>
                <a href="#pricing">Start free <ArrowRight aria-hidden="true" /></a>
              </ElfButton>
              <ElfButton as-child size="lg" variant="outline" glass>
                <a href="#features"><Play aria-hidden="true" /> See how it works</a>
              </ElfButton>
            </div>
          </div>

          <ElfCard glass class="mx-auto w-full max-w-3xl gap-4" aria-label="Product preview">
            <ElfCardHeader>
              <ElfCardTitle as="h2">
                Checkout service, last 24 hours
              </ElfCardTitle>
              <ElfCardDescription>Live view of the three busiest pipelines.</ElfCardDescription>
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

      <section aria-labelledby="logos-heading" class="border-b py-12">
        <div class="mx-auto max-w-6xl px-4 sm:px-6">
          <h2 id="logos-heading" class="text-center text-sm font-medium text-muted-foreground">
            Trusted by teams who ship every day
          </h2>
          <ul class="mt-6 grid grid-cols-2 gap-x-6 gap-y-4 text-center sm:grid-cols-3 lg:grid-cols-6">
            <li v-for="logo in logos" :key="logo" class="text-lg font-semibold tracking-tight text-muted-foreground">
              {{ logo }}
            </li>
          </ul>
        </div>
      </section>

      <section id="features" aria-labelledby="features-heading" class="relative scroll-mt-16 overflow-hidden py-20">
        <div class="pointer-events-none absolute inset-0 bg-linear-to-br from-primary/15 via-transparent to-chart-2/15" aria-hidden="true" />
        <div class="relative mx-auto max-w-6xl px-4 sm:px-6">
          <div class="mx-auto mb-12 max-w-2xl text-center">
            <h2 id="features-heading" class="text-3xl font-semibold tracking-tight sm:text-4xl">
              Everything you need to run production
            </h2>
            <p class="mt-3 text-muted-foreground">
              One platform for tracing, alerting and pipelines, so the whole team works from the same facts.
            </p>
          </div>
          <ul class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <li v-for="feature in features" :key="feature.title">
              <ElfCard glass class="h-full">
                <ElfCardHeader>
                  <span class="mb-2 flex size-10 items-center justify-center rounded-md bg-primary/15 text-primary">
                    <component :is="feature.icon" class="size-5" aria-hidden="true" />
                  </span>
                  <ElfCardTitle>{{ feature.title }}</ElfCardTitle>
                  <ElfCardDescription>{{ feature.description }}</ElfCardDescription>
                </ElfCardHeader>
              </ElfCard>
            </li>
          </ul>
        </div>
      </section>

      <section id="pricing" aria-labelledby="pricing-heading" class="scroll-mt-16 border-y py-20">
        <div class="mx-auto max-w-6xl px-4 sm:px-6">
          <div class="mx-auto mb-10 grid max-w-2xl justify-items-center gap-4 text-center">
            <h2 id="pricing-heading" class="text-3xl font-semibold tracking-tight sm:text-4xl">
              Simple pricing that scales with you
            </h2>
            <ElfToggleGroup v-model="billing" type="single" variant="outline" aria-label="Billing period">
              <ElfToggleGroupItem value="monthly">
                Monthly
              </ElfToggleGroupItem>
              <ElfToggleGroupItem value="yearly">
                Yearly <ElfBadge variant="success" class="ml-1">
                  Save 20%
                </ElfBadge>
              </ElfToggleGroupItem>
            </ElfToggleGroup>
          </div>
          <ul class="grid gap-4 lg:grid-cols-3">
            <li v-for="plan in plans" :key="plan.id">
              <ElfCard class="h-full" :class="plan.featured && 'border-primary ring-1 ring-primary'">
                <ElfCardHeader>
                  <ElfCardTitle as="h3" class="flex items-center gap-2">
                    {{ plan.name }}
                    <ElfBadge v-if="plan.featured">
                      Most popular
                    </ElfBadge>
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

      <section id="testimonials" aria-labelledby="testimonials-heading" class="scroll-mt-16 py-20">
        <div class="mx-auto max-w-5xl px-4 sm:px-6">
          <h2 id="testimonials-heading" class="mb-10 text-center text-3xl font-semibold tracking-tight sm:text-4xl">
            Loved by engineers
          </h2>
          <ElfCarousel label="Customer testimonials" :opts="{ align: 'start', loop: true }" class="px-0 sm:px-2">
            <ElfCarouselContent>
              <ElfCarouselItem v-for="item in testimonials" :key="item.name" class="md:basis-1/2">
                <figure class="flex h-full flex-col justify-between gap-6 rounded-lg border bg-card p-6 text-card-foreground">
                  <blockquote class="text-pretty">
                    "{{ item.quote }}"
                  </blockquote>
                  <figcaption class="flex items-center gap-3">
                    <ElfAvatar>
                      <ElfAvatarFallback :name="item.name" />
                    </ElfAvatar>
                    <span class="grid text-sm">
                      <span class="font-medium">{{ item.name }}</span>
                      <span class="text-muted-foreground">{{ item.role }}</span>
                    </span>
                  </figcaption>
                </figure>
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
        <div class="relative overflow-hidden rounded-xl border bg-linear-to-br from-primary/20 via-card to-card p-8 sm:p-12">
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
      <div class="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:px-6 lg:grid-cols-[1.5fr_3fr]">
        <div class="grid content-start gap-2">
          <p class="text-lg font-semibold tracking-tight">
            Relaywise
          </p>
          <p class="max-w-xs text-sm text-muted-foreground">
            Observability for teams that would rather be building.
          </p>
        </div>
        <nav aria-label="Footer" class="grid grid-cols-2 gap-8 sm:grid-cols-4">
          <div v-for="column in footerColumns" :key="column.title" class="grid content-start gap-3">
            <h2 class="text-sm font-semibold">
              {{ column.title }}
            </h2>
            <ul class="grid gap-2 text-sm text-muted-foreground">
              <li v-for="link in column.links" :key="link">
                <a href="#top" class="rounded-sm outline-none hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50">{{ link }}</a>
              </li>
            </ul>
          </div>
        </nav>
      </div>
      <div class="border-t py-6 text-center text-xs text-muted-foreground">
        &copy; 2026 Relaywise, Inc. All rights reserved.
      </div>
    </footer>
  </div>
</template>
