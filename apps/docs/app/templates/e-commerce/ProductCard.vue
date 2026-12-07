<script setup lang="ts">
import type { Product } from './data'
import { Plus } from '@lucide/vue'
import { formatPrice } from './data'

defineProps<{ product: Product }>()
const emit = defineEmits<{ open: [], add: [] }>()
</script>

<template>
  <ElfCard class="group/product h-full gap-0 overflow-hidden py-0">
    <div
      aria-hidden="true"
      class="relative block aspect-square w-full cursor-pointer overflow-hidden outline-none"
      :class="product.gradient"
      @click="emit('open')"
    >
      <component :is="product.icon" class="absolute inset-0 m-auto size-14 text-foreground/70 transition-transform group-hover/product:scale-110 motion-reduce:transition-none" />
      <ElfBadge v-if="product.badge" class="absolute top-3 left-3" :variant="product.badge === 'New' ? 'info' : 'default'">
        {{ product.badge }}
      </ElfBadge>
    </div>
    <div class="flex flex-1 flex-col gap-2 p-4">
      <p class="text-xs text-muted-foreground">
        {{ product.category }}
      </p>
      <h3 class="text-base leading-snug font-semibold">
        <button
          type="button"
          class="rounded-sm text-left underline decoration-1 underline-offset-4 outline-none hover:decoration-2 focus-visible:ring-3 focus-visible:ring-ring/50"
          @click="emit('open')"
        >
          {{ product.name }}
        </button>
      </h3>
      <div class="flex items-center gap-2">
        <ElfRating :model-value="product.rating" readonly allow-half size="sm" :aria-label="`Rated ${product.rating} out of 5`" />
        <span class="text-xs text-muted-foreground">({{ product.reviews }})</span>
      </div>
      <div class="mt-auto flex items-center justify-between gap-2 pt-2">
        <span class="text-lg font-semibold tabular-nums">{{ formatPrice(product.price) }}</span>
        <ElfButton size="sm" :aria-label="`Add ${product.name} to cart`" @click="emit('add')">
          <Plus aria-hidden="true" /> Add
        </ElfButton>
      </div>
    </div>
  </ElfCard>
</template>
