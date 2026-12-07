<script setup lang="ts">
import type { CartEntry, CartLine, CategoryName, Product, SortKey } from './data'
import { CircleCheck, Search, ShoppingCart, SlidersHorizontal } from '@lucide/vue'
import { computed, ref, watch } from 'vue'
import CartSheet from './CartSheet.vue'
import Checkout from './Checkout.vue'
import {
  FREE_SHIPPING_FROM,
  formatPrice,
  priceBounds,
  products,
  SHIPPING_FEE,
  sortOptions,
  TAX_RATE,
} from './data'
import FilterPanel from './FilterPanel.vue'
import ProductCard from './ProductCard.vue'
import ProductDetail from './ProductDetail.vue'

type View = 'catalog' | 'product' | 'checkout' | 'success'

const view = ref<View>('catalog')
const activeId = ref(products[0]!.id)
const search = ref('')
const selectedCategories = ref<CategoryName[]>([])
const price = ref([priceBounds.min, priceBounds.max])
const minRating = ref(0)
const sort = ref<SortKey>('featured')
const lines = ref<CartLine[]>([
  { key: 'bottle|Moss|750 ml', productId: 'bottle', color: 'Moss', size: '750 ml', quantity: 2 },
])
const cartOpen = ref(false)
const filtersOpen = ref(false)
const order = ref({ number: '', email: '', total: 0 })

const activeProduct = computed<Product>(() => products.find(p => p.id === activeId.value) ?? products[0]!)

const counts = computed(() => {
  const result = { Outdoor: 0, Kitchen: 0, Home: 0, Carry: 0 } satisfies Record<CategoryName, number>
  for (const product of products) result[product.category]++
  return result
})

const filtered = computed(() => {
  const query = search.value.trim().toLowerCase()
  const [low = priceBounds.min, high = priceBounds.max] = price.value
  const result = products.filter(p =>
    (!query || `${p.name} ${p.summary} ${p.category}`.toLowerCase().includes(query))
    && (!selectedCategories.value.length || selectedCategories.value.includes(p.category))
    && p.price >= low && p.price <= high
    && p.rating >= minRating.value,
  )
  if (sort.value === 'price-asc') result.sort((a, b) => a.price - b.price)
  if (sort.value === 'price-desc') result.sort((a, b) => b.price - a.price)
  if (sort.value === 'rating') result.sort((a, b) => b.rating - a.rating)
  return result
})

const hasFilters = computed(() =>
  !!search.value || selectedCategories.value.length > 0 || minRating.value > 0
  || price.value[0] !== priceBounds.min || price.value[1] !== priceBounds.max,
)

function clearFilters() {
  search.value = ''
  selectedCategories.value = []
  price.value = [priceBounds.min, priceBounds.max]
  minRating.value = 0
}

const entries = computed<CartEntry[]>(() =>
  lines.value.flatMap((line) => {
    const product = products.find(p => p.id === line.productId)
    return product ? [{ line, product }] : []
  }),
)
const itemCount = computed(() => lines.value.reduce((sum, line) => sum + line.quantity, 0))
const subtotal = computed(() => entries.value.reduce((sum, e) => sum + e.product.price * e.line.quantity, 0))
const shipping = computed(() => (subtotal.value === 0 || subtotal.value >= FREE_SHIPPING_FROM ? 0 : SHIPPING_FEE))
const tax = computed(() => Math.round(subtotal.value * TAX_RATE * 100) / 100)
const total = computed(() => subtotal.value + shipping.value + tax.value)

function addToCart(product: Product, options?: { color: string, size: string, quantity: number }) {
  const color = options?.color ?? product.colors[0] ?? ''
  const size = options?.size ?? product.sizes[0] ?? ''
  const quantity = options?.quantity ?? 1
  const key = `${product.id}|${color}|${size}`
  const existing = lines.value.find(line => line.key === key)
  if (existing) existing.quantity = Math.min(10, existing.quantity + quantity)
  else lines.value.push({ key, productId: product.id, color, size, quantity })
  toast('Added to cart', { description: `${product.name}${color ? `, ${color}` : ''}` })
}

function setQuantity(key: string, value: number) {
  const line = lines.value.find(l => l.key === key)
  if (line) line.quantity = value
}
function removeLine(key: string) {
  lines.value = lines.value.filter(l => l.key !== key)
}

function openProduct(product: Product) {
  activeId.value = product.id
  view.value = 'product'
}
function startCheckout() {
  cartOpen.value = false
  view.value = 'checkout'
}
function placeOrder(email: string) {
  order.value = { number: `FW-${Math.floor(100000 + Math.random() * 900000)}`, email, total: total.value }
  lines.value = []
  view.value = 'success'
}

watch(search, (value) => {
  if (value && view.value !== 'catalog') view.value = 'catalog'
})
watch(view, () => {
  if (typeof window !== 'undefined') window.scrollTo({ top: 0 })
})
</script>

<template>
  <div class="min-h-dvh bg-background pb-24 text-foreground">
    <header class="sticky top-0 z-30 border-b bg-background/90 backdrop-blur">
      <div class="mx-auto flex max-w-7xl flex-wrap items-center gap-x-6 gap-y-3 px-4 py-3 sm:px-6">
        <button
          type="button"
          class="rounded-sm text-xl font-semibold tracking-tight outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
          @click="view = 'catalog'"
        >
          Fernwood
        </button>
        <ElfInputGroup class="order-3 w-full sm:order-none sm:max-w-md sm:flex-1">
          <ElfInputGroupAddon>
            <Search aria-hidden="true" />
          </ElfInputGroupAddon>
          <ElfInput v-model="search" type="search" placeholder="Search products" aria-label="Search products" />
        </ElfInputGroup>
        <ElfButton variant="outline" class="ml-auto" :aria-label="`Open cart, ${itemCount} items`" @click="cartOpen = true">
          <ShoppingCart aria-hidden="true" /> Cart
          <ElfBadge variant="default" aria-hidden="true">
            {{ itemCount }}
          </ElfBadge>
        </ElfButton>
      </div>
    </header>

    <main class="mx-auto max-w-7xl px-4 py-8 sm:px-6">
      <div v-if="view === 'catalog'" class="grid gap-8">
        <div class="grid gap-1">
          <h1 class="text-3xl font-semibold tracking-tight">
            Outdoor and home essentials
          </h1>
          <p class="text-muted-foreground">
            Well-made things for trips, kitchens and quiet evenings.
          </p>
        </div>

        <div class="grid items-start gap-8 lg:grid-cols-[15rem_1fr]">
          <aside aria-label="Filters" class="sticky top-24 hidden lg:block">
            <FilterPanel v-model:categories="selectedCategories" v-model:price="price" v-model:rating="minRating" prefix="side" :counts="counts" />
            <ElfButton v-if="hasFilters" variant="underline" size="sm" class="mt-4 px-0" @click="clearFilters">
              Clear all filters
            </ElfButton>
          </aside>

          <section aria-labelledby="catalog-heading" class="grid gap-5">
            <div class="flex flex-wrap items-center justify-between gap-3">
              <h2 id="catalog-heading" class="text-sm text-muted-foreground" aria-live="polite">
                {{ filtered.length }} {{ filtered.length === 1 ? 'product' : 'products' }}
              </h2>
              <div class="flex items-center gap-2">
                <ElfSheet v-model:open="filtersOpen">
                  <ElfSheetTrigger as-child>
                    <ElfButton variant="outline" class="lg:hidden">
                      <SlidersHorizontal aria-hidden="true" /> Filters
                    </ElfButton>
                  </ElfSheetTrigger>
                  <ElfSheetContent side="left">
                    <ElfSheetHeader>
                      <ElfSheetTitle>Filters</ElfSheetTitle>
                      <ElfSheetDescription>Narrow the catalog by category, price and rating.</ElfSheetDescription>
                    </ElfSheetHeader>
                    <FilterPanel v-model:categories="selectedCategories" v-model:price="price" v-model:rating="minRating" prefix="sheet" :counts="counts" />
                    <ElfSheetFooter>
                      <ElfButton variant="outline" @click="clearFilters">
                        Clear all
                      </ElfButton>
                      <ElfButton @click="filtersOpen = false">
                        Show {{ filtered.length }} results
                      </ElfButton>
                    </ElfSheetFooter>
                  </ElfSheetContent>
                </ElfSheet>
                <ElfSelect v-model="sort">
                  <ElfSelectTrigger aria-label="Sort products" class="w-48">
                    <ElfSelectValue />
                  </ElfSelectTrigger>
                  <ElfSelectContent>
                    <ElfSelectItem v-for="option in sortOptions" :key="option.value" :value="option.value">
                      {{ option.label }}
                    </ElfSelectItem>
                  </ElfSelectContent>
                </ElfSelect>
              </div>
            </div>

            <ul v-if="filtered.length" class="grid grid-cols-1 gap-4 min-[480px]:grid-cols-2 xl:grid-cols-3">
              <li v-for="product in filtered" :key="product.id">
                <ProductCard :product="product" @open="openProduct(product)" @add="addToCart(product)" />
              </li>
            </ul>
            <ElfEmpty v-else>
              <ElfEmptyHeader>
                <ElfEmptyMedia variant="icon">
                  <Search />
                </ElfEmptyMedia>
                <ElfEmptyTitle>No products match</ElfEmptyTitle>
                <ElfEmptyDescription>Try a different search or remove a filter.</ElfEmptyDescription>
              </ElfEmptyHeader>
              <ElfEmptyContent>
                <ElfButton variant="outline" @click="clearFilters">
                  Clear filters
                </ElfButton>
              </ElfEmptyContent>
            </ElfEmpty>
          </section>
        </div>
      </div>

      <ProductDetail
        v-else-if="view === 'product'"
        :product="activeProduct"
        @back="view = 'catalog'"
        @add="addToCart(activeProduct, $event)"
      />

      <Checkout
        v-else-if="view === 'checkout'"
        :entries="entries"
        :subtotal="subtotal"
        :shipping="shipping"
        :tax="tax"
        :total="total"
        @back="view = 'catalog'"
        @place="placeOrder"
      />

      <ElfEmpty v-else class="mx-auto max-w-lg py-16">
        <ElfEmptyHeader>
          <ElfEmptyMedia variant="icon">
            <CircleCheck />
          </ElfEmptyMedia>
          <ElfEmptyTitle as="h1">
            Thank you, your order is confirmed
          </ElfEmptyTitle>
          <ElfEmptyDescription>
            Order {{ order.number }} for {{ formatPrice(order.total) }} is being prepared. A receipt was sent to {{ order.email }}.
          </ElfEmptyDescription>
        </ElfEmptyHeader>
        <ElfEmptyContent>
          <ElfButton @click="view = 'catalog'">
            Continue shopping
          </ElfButton>
        </ElfEmptyContent>
      </ElfEmpty>
    </main>

    <CartSheet
      v-model:open="cartOpen"
      :entries="entries"
      :subtotal="subtotal"
      :shipping="shipping"
      :tax="tax"
      :total="total"
      @quantity="setQuantity"
      @remove="removeLine"
      @checkout="startCheckout"
    />
  </div>
</template>
