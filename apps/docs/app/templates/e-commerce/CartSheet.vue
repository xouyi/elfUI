<script setup lang="ts">
import type { CartEntry } from './data'
import { ShoppingBag, Trash2 } from '@lucide/vue'
import { FREE_SHIPPING_FROM, formatPrice } from './data'

defineProps<{
  entries: CartEntry[]
  subtotal: number
  shipping: number
  tax: number
  total: number
}>()
const emit = defineEmits<{ quantity: [key: string, value: number], remove: [key: string], checkout: [] }>()
const open = defineModel<boolean>('open', { required: true })
</script>

<template>
  <ElfSheet v-model:open="open">
    <ElfSheetContent glass class="gap-0 p-0 sm:p-0">
      <ElfSheetHeader class="border-b p-4 sm:p-6">
        <ElfSheetTitle>Your cart</ElfSheetTitle>
        <ElfSheetDescription>
          {{ entries.length ? `Free shipping on orders over ${formatPrice(FREE_SHIPPING_FROM)}.` : 'Nothing here yet.' }}
        </ElfSheetDescription>
      </ElfSheetHeader>

      <div v-if="!entries.length" class="flex flex-1 flex-col items-center justify-center gap-3 p-6 text-center">
        <ShoppingBag class="size-10 text-muted-foreground" aria-hidden="true" />
        <p class="font-medium">
          Your cart is empty
        </p>
        <ElfButton variant="outline" @click="open = false">
          Keep browsing
        </ElfButton>
      </div>

      <template v-else>
        <ul class="flex-1 divide-y overflow-y-auto px-4 sm:px-6">
          <li v-for="entry in entries" :key="entry.line.key" class="flex gap-3 py-4">
            <div class="flex size-16 shrink-0 items-center justify-center rounded-md border" :class="entry.product.gradient" aria-hidden="true">
              <component :is="entry.product.icon" class="size-6 text-foreground/70" />
            </div>
            <div class="grid min-w-0 flex-1 gap-1">
              <p class="truncate text-sm font-medium">
                {{ entry.product.name }}
              </p>
              <p class="truncate text-xs text-muted-foreground">
                {{ [entry.line.color, entry.line.size].filter(Boolean).join(' / ') || 'Standard' }}
              </p>
              <div class="mt-1 flex items-center justify-between gap-2">
                <ElfNumberField
                  :model-value="entry.line.quantity"
                  :min="1"
                  :max="10"
                  :aria-label="`Quantity of ${entry.product.name}`"
                  class="w-28"
                  @update:model-value="emit('quantity', entry.line.key, $event ?? 1)"
                />
                <span class="text-sm font-semibold tabular-nums">{{ formatPrice(entry.product.price * entry.line.quantity) }}</span>
              </div>
            </div>
            <ElfButton variant="ghost" size="icon" :aria-label="`Remove ${entry.product.name}`" @click="emit('remove', entry.line.key)">
              <Trash2 aria-hidden="true" />
            </ElfButton>
          </li>
        </ul>

        <ElfSheetFooter class="flex-col gap-3 border-t p-4 sm:flex-col sm:p-6">
          <dl class="grid gap-1 text-sm">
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
                Estimated tax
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
          <ElfButton size="lg" class="w-full" @click="emit('checkout')">
            Checkout
          </ElfButton>
        </ElfSheetFooter>
      </template>
    </ElfSheetContent>
  </ElfSheet>
</template>
