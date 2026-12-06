<script setup lang="ts">
import type { CartEntry } from './data'
import { ChevronLeft } from '@lucide/vue'
import { computed, reactive, ref } from 'vue'
import { countries, formatPrice } from './data'

defineProps<{
  entries: CartEntry[]
  subtotal: number
  shipping: number
  tax: number
  total: number
}>()
const emit = defineEmits<{ back: [], place: [email: string] }>()

const step = ref(1)
const attempted = reactive<Record<number, boolean>>({ 1: false, 2: false })
const form = reactive({
  name: '',
  email: '',
  address: '',
  city: '',
  postal: '',
  country: '',
  method: 'card',
  cardName: '',
  cardNumber: '',
  expiry: '',
  cvc: '',
})

const shippingErrors = computed(() => ({
  name: form.name.trim().length >= 2 ? '' : 'Enter your full name.',
  email: /^\S[^\s@]*@\S+\.\S+$/.test(form.email) ? '' : 'Enter a valid email address.',
  address: form.address.trim().length >= 5 ? '' : 'Enter your street address.',
  city: form.city.trim() ? '' : 'Enter your city.',
  postal: /^[\w -]{3,10}$/.test(form.postal.trim()) ? '' : 'Enter a valid postal code.',
  country: form.country ? '' : 'Choose a country.',
}))
const paymentErrors = computed(() => {
  if (form.method !== 'card') return { cardName: '', cardNumber: '', expiry: '', cvc: '' }
  return {
    cardName: form.cardName.trim() ? '' : 'Enter the name on the card.',
    cardNumber: /^\d{16}$/.test(form.cardNumber.replace(/\s/g, '')) ? '' : 'Enter a 16 digit card number.',
    expiry: /^(0[1-9]|1[0-2])\/\d{2}$/.test(form.expiry) ? '' : 'Use the format MM/YY.',
    cvc: /^\d{3,4}$/.test(form.cvc) ? '' : 'Enter the 3 or 4 digit code.',
  }
})

const shippingValid = computed(() => Object.values(shippingErrors.value).every(e => !e))
const paymentValid = computed(() => Object.values(paymentErrors.value).every(e => !e))

function next() {
  if (step.value === 1) {
    attempted[1] = true
    if (shippingValid.value) step.value = 2
  }
  else if (step.value === 2) {
    attempted[2] = true
    if (paymentValid.value) step.value = 3
  }
}

const methodLabels: Record<string, string> = { card: 'Credit or debit card', transfer: 'Bank transfer', cod: 'Pay on delivery' }
const steps = [
  { step: 1, title: 'Shipping' },
  { step: 2, title: 'Payment' },
  { step: 3, title: 'Review' },
]
</script>

<template>
  <div class="grid gap-8">
    <ElfButton variant="ghost" size="sm" class="w-fit" @click="emit('back')">
      <ChevronLeft aria-hidden="true" /> Back to shop
    </ElfButton>
    <h1 class="text-3xl font-semibold tracking-tight">
      Checkout
    </h1>

    <ElfStepper v-model="step" aria-label="Checkout progress" class="max-w-xl">
      <ElfStepperItem v-for="item in steps" :key="item.step" :step="item.step">
        <ElfStepperTrigger>
          <ElfStepperIndicator />
          <ElfStepperTitle>{{ item.title }}</ElfStepperTitle>
        </ElfStepperTrigger>
        <ElfStepperSeparator v-if="item.step < steps.length" />
      </ElfStepperItem>
    </ElfStepper>

    <div class="grid items-start gap-8 lg:grid-cols-[1fr_22rem]">
      <ElfCard>
        <ElfCardContent>
          <form v-if="step === 1" class="grid gap-5 sm:grid-cols-2" novalidate aria-label="Shipping details" @submit.prevent="next">
            <ElfField label="Full name" required :error="attempted[1] ? shippingErrors.name : ''">
              <ElfFieldControl>
                <ElfInput v-model="form.name" autocomplete="name" />
              </ElfFieldControl>
            </ElfField>
            <ElfField label="Email" required :error="attempted[1] ? shippingErrors.email : ''">
              <ElfFieldControl>
                <ElfInput v-model="form.email" type="email" autocomplete="email" placeholder="you@example.com" />
              </ElfFieldControl>
            </ElfField>
            <ElfField label="Street address" required class="sm:col-span-2" :error="attempted[1] ? shippingErrors.address : ''">
              <ElfFieldControl>
                <ElfInput v-model="form.address" autocomplete="street-address" />
              </ElfFieldControl>
            </ElfField>
            <ElfField label="City" required :error="attempted[1] ? shippingErrors.city : ''">
              <ElfFieldControl>
                <ElfInput v-model="form.city" autocomplete="address-level2" />
              </ElfFieldControl>
            </ElfField>
            <ElfField label="Postal code" required :error="attempted[1] ? shippingErrors.postal : ''">
              <ElfFieldControl>
                <ElfInput v-model="form.postal" autocomplete="postal-code" />
              </ElfFieldControl>
            </ElfField>
            <ElfField label="Country" required class="sm:col-span-2" :error="attempted[1] ? shippingErrors.country : ''">
              <ElfSelect v-model="form.country">
                <ElfFieldControl>
                  <ElfSelectTrigger>
                    <ElfSelectValue placeholder="Select a country" />
                  </ElfSelectTrigger>
                </ElfFieldControl>
                <ElfSelectContent>
                  <ElfSelectItem v-for="country in countries" :key="country" :value="country">
                    {{ country }}
                  </ElfSelectItem>
                </ElfSelectContent>
              </ElfSelect>
            </ElfField>
            <div class="sm:col-span-2">
              <ElfButton type="submit">
                Continue to payment
              </ElfButton>
            </div>
          </form>

          <form v-else-if="step === 2" class="grid gap-5" novalidate aria-label="Payment details" @submit.prevent="next">
            <ElfRadioGroup v-model="form.method" aria-label="Payment method">
              <div v-for="(label, value) in methodLabels" :key="value" class="flex items-center gap-3">
                <ElfRadioGroupItem :id="`pay-${value}`" :value="value" />
                <ElfLabel :for="`pay-${value}`" class="font-normal">
                  {{ label }}
                </ElfLabel>
              </div>
            </ElfRadioGroup>
            <div v-if="form.method === 'card'" class="grid gap-5 sm:grid-cols-2">
              <ElfField label="Name on card" required class="sm:col-span-2" :error="attempted[2] ? paymentErrors.cardName : ''">
                <ElfFieldControl>
                  <ElfInput v-model="form.cardName" autocomplete="cc-name" />
                </ElfFieldControl>
              </ElfField>
              <ElfField label="Card number" required class="sm:col-span-2" :error="attempted[2] ? paymentErrors.cardNumber : ''">
                <ElfFieldControl>
                  <ElfInput v-model="form.cardNumber" inputmode="numeric" autocomplete="cc-number" placeholder="4242 4242 4242 4242" />
                </ElfFieldControl>
              </ElfField>
              <ElfField label="Expiry" required :error="attempted[2] ? paymentErrors.expiry : ''">
                <ElfFieldControl>
                  <ElfInput v-model="form.expiry" autocomplete="cc-exp" placeholder="MM/YY" />
                </ElfFieldControl>
              </ElfField>
              <ElfField label="Security code" required :error="attempted[2] ? paymentErrors.cvc : ''">
                <ElfFieldControl>
                  <ElfInput v-model="form.cvc" inputmode="numeric" autocomplete="cc-csc" />
                </ElfFieldControl>
              </ElfField>
            </div>
            <p v-else class="text-sm text-muted-foreground">
              {{ form.method === 'transfer' ? 'Bank details are emailed after you place the order.' : 'Pay the courier when your order arrives.' }}
            </p>
            <div class="flex flex-wrap gap-2">
              <ElfButton type="button" variant="outline" @click="step = 1">
                Back
              </ElfButton>
              <ElfButton type="submit">
                Review order
              </ElfButton>
            </div>
          </form>

          <div v-else class="grid gap-5">
            <h2 class="text-lg font-semibold">
              Review your order
            </h2>
            <dl class="grid gap-4 text-sm sm:grid-cols-2">
              <div>
                <dt class="font-medium">
                  Ship to
                </dt>
                <dd class="text-muted-foreground">
                  {{ form.name }}<br>{{ form.address }}<br>{{ form.postal }} {{ form.city }}, {{ form.country }}
                </dd>
              </div>
              <div>
                <dt class="font-medium">
                  Payment
                </dt>
                <dd class="text-muted-foreground">
                  {{ methodLabels[form.method] }}<template v-if="form.method === 'card'">
                    <br>Ending in {{ form.cardNumber.replace(/\s/g, '').slice(-4) }}
                  </template>
                </dd>
              </div>
            </dl>
            <div class="flex flex-wrap gap-2">
              <ElfButton type="button" variant="outline" @click="step = 2">
                Back
              </ElfButton>
              <ElfButton type="button" @click="emit('place', form.email)">
                Place order
              </ElfButton>
            </div>
          </div>
        </ElfCardContent>
      </ElfCard>

      <ElfCard class="lg:sticky lg:top-24">
        <ElfCardHeader>
          <ElfCardTitle as="h2">
            Order summary
          </ElfCardTitle>
        </ElfCardHeader>
        <ElfCardContent class="grid gap-4">
          <ul class="grid gap-3">
            <li v-for="entry in entries" :key="entry.line.key" class="flex justify-between gap-3 text-sm">
              <span class="min-w-0">
                <span class="block truncate">{{ entry.product.name }}</span>
                <span class="text-xs text-muted-foreground">Qty {{ entry.line.quantity }}</span>
              </span>
              <span class="tabular-nums">{{ formatPrice(entry.product.price * entry.line.quantity) }}</span>
            </li>
          </ul>
          <dl class="grid gap-1 border-t pt-3 text-sm">
            <div class="flex justify-between">
              <dt class="text-muted-foreground">
                Subtotal
              </dt>
              <dd class="tabular-nums">
                {{ formatPrice(subtotal) }}
              </dd>
            </div>
            <div class="flex justify-between">
              <dt class="text-muted-foreground">
                Shipping
              </dt>
              <dd class="tabular-nums">
                {{ shipping ? formatPrice(shipping) : 'Free' }}
              </dd>
            </div>
            <div class="flex justify-between">
              <dt class="text-muted-foreground">
                Tax
              </dt>
              <dd class="tabular-nums">
                {{ formatPrice(tax) }}
              </dd>
            </div>
            <div class="mt-2 flex justify-between border-t pt-2 text-base font-semibold">
              <dt>Total</dt>
              <dd class="tabular-nums">
                {{ formatPrice(total) }}
              </dd>
            </div>
          </dl>
        </ElfCardContent>
      </ElfCard>
    </div>
  </div>
</template>
