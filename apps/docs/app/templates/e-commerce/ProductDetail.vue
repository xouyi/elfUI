<script setup lang="ts">
import type { Product } from './data'
import { ChevronLeft, ShoppingCart } from '@lucide/vue'
import { ref, watch } from 'vue'
import { faq, formatPrice, galleryGradients, swatchClasses } from './data'

const props = defineProps<{ product: Product }>()
const emit = defineEmits<{ back: [], add: [options: { color: string, size: string, quantity: number }] }>()

const color = ref(props.product.colors[0] ?? '')
const size = ref(props.product.sizes[0] ?? '')
const quantity = ref(1)

watch(() => props.product.id, () => {
  color.value = props.product.colors[0] ?? ''
  size.value = props.product.sizes[0] ?? ''
  quantity.value = 1
})

function add() {
  emit('add', { color: color.value, size: size.value, quantity: quantity.value || 1 })
}
</script>

<template>
  <div class="grid gap-8">
    <ElfButton variant="ghost" size="sm" class="w-fit" @click="emit('back')">
      <ChevronLeft aria-hidden="true" /> Back to shop
    </ElfButton>

    <div class="grid gap-8 lg:grid-cols-2 lg:gap-12">
      <ElfCarousel class="w-full" :label="`${product.name} gallery`" :opts="{ loop: true }">
        <ElfCarouselContent>
          <ElfCarouselItem v-for="(gradient, index) in galleryGradients" :key="gradient">
            <div
              role="img"
              :aria-label="`${product.name}, view ${index + 1} of ${galleryGradients.length}`"
              class="relative flex aspect-square items-center justify-center overflow-hidden rounded-lg border"
              :class="index === 0 ? product.gradient : gradient"
            >
              <component :is="product.icon" class="size-24 text-foreground/70" aria-hidden="true" />
            </div>
          </ElfCarouselItem>
        </ElfCarouselContent>
        <ElfCarouselPrevious />
        <ElfCarouselNext />
        <ElfCarouselDots />
      </ElfCarousel>

      <div class="grid content-start gap-5">
        <div class="grid gap-2">
          <p class="text-sm text-muted-foreground">
            {{ product.category }}
          </p>
          <h1 class="text-3xl font-semibold tracking-tight text-balance">
            {{ product.name }}
          </h1>
          <div class="flex items-center gap-2">
            <ElfRating :model-value="product.rating" readonly allow-half size="sm" :aria-label="`Rated ${product.rating} out of 5`" />
            <span class="text-sm text-muted-foreground">{{ product.rating }} ({{ product.reviews }} reviews)</span>
          </div>
          <p class="text-2xl font-semibold tabular-nums">
            {{ formatPrice(product.price) }}
          </p>
          <p class="text-muted-foreground">
            {{ product.summary }}
          </p>
        </div>

        <div v-if="product.colors.length" class="grid gap-2">
          <p class="text-sm font-medium">
            Colour: <span class="text-muted-foreground">{{ color }}</span>
          </p>
          <ElfToggleGroup v-model="color" type="single" variant="outline" aria-label="Colour" class="flex-wrap">
            <ElfToggleGroupItem v-for="option in product.colors" :key="option" :value="option" :aria-label="option">
              <span class="size-4 rounded-full border" :class="swatchClasses[option]" aria-hidden="true" />
              {{ option }}
            </ElfToggleGroupItem>
          </ElfToggleGroup>
        </div>

        <div v-if="product.sizes.length" class="grid gap-2">
          <p class="text-sm font-medium">
            Size
          </p>
          <ElfToggleGroup v-model="size" type="single" variant="outline" aria-label="Size" class="flex-wrap">
            <ElfToggleGroupItem v-for="option in product.sizes" :key="option" :value="option">
              {{ option }}
            </ElfToggleGroupItem>
          </ElfToggleGroup>
        </div>

        <div class="flex flex-wrap items-end gap-3">
          <div class="grid gap-2">
            <ElfLabel for="pdp-quantity">
              Quantity
            </ElfLabel>
            <ElfNumberField id="pdp-quantity" v-model="quantity" :min="1" :max="10" class="w-32" />
          </div>
          <ElfButton size="lg" class="flex-1 sm:flex-none" @click="add">
            <ShoppingCart aria-hidden="true" /> Add to cart
          </ElfButton>
        </div>
      </div>
    </div>

    <ElfTabs default-value="description" class="w-full">
      <ElfTabsList aria-label="Product information">
        <ElfTabsTrigger value="description">
          Description
        </ElfTabsTrigger>
        <ElfTabsTrigger value="reviews">
          Reviews ({{ product.reviews }})
        </ElfTabsTrigger>
        <ElfTabsTrigger value="shipping">
          Shipping
        </ElfTabsTrigger>
      </ElfTabsList>
      <ElfTabsContent value="description" class="max-w-prose text-sm leading-relaxed">
        {{ product.description }}
      </ElfTabsContent>
      <ElfTabsContent value="reviews">
        <ul class="grid max-w-2xl gap-5">
          <li v-for="review in product.reviewList" :key="review.author" class="grid gap-1 border-b pb-5 last:border-b-0">
            <div class="flex flex-wrap items-center gap-2">
              <ElfRating :model-value="review.rating" readonly size="sm" :aria-label="`Rated ${review.rating} out of 5`" />
              <span class="font-medium">{{ review.title }}</span>
            </div>
            <p class="text-sm">
              {{ review.body }}
            </p>
            <p class="text-xs text-muted-foreground">
              {{ review.author }}, {{ review.date }}
            </p>
          </li>
        </ul>
      </ElfTabsContent>
      <ElfTabsContent value="shipping" class="max-w-prose text-sm leading-relaxed">
        <ul class="list-disc space-y-1 pl-5">
          <li>Free standard shipping on orders over $100, otherwise $9.</li>
          <li>Standard delivery takes 3 to 5 business days. Express takes 1 to 2.</li>
          <li>Free returns within 30 days of delivery.</li>
        </ul>
      </ElfTabsContent>
    </ElfTabs>

    <section aria-labelledby="pdp-faq" class="grid max-w-2xl gap-3">
      <h2 id="pdp-faq" class="text-xl font-semibold">
        Questions
      </h2>
      <ElfAccordion type="single" collapsible class="w-full">
        <ElfAccordionItem v-for="item in faq" :key="item.value" :value="item.value">
          <ElfAccordionTrigger>{{ item.question }}</ElfAccordionTrigger>
          <ElfAccordionContent>{{ item.answer }}</ElfAccordionContent>
        </ElfAccordionItem>
      </ElfAccordion>
    </section>
  </div>
</template>
