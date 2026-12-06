<script setup lang="ts">
import type { CategoryName } from './data'
import { categories, formatPrice, priceBounds } from './data'

const props = defineProps<{
  /** Prefix that keeps element ids unique when the panel is rendered twice (sidebar and sheet). */
  prefix: string
  counts: Record<CategoryName, number>
}>()

const selected = defineModel<CategoryName[]>('categories', { required: true })
const price = defineModel<number[]>('price', { required: true })
const minRating = defineModel<number>('rating', { required: true })

function toggle(category: CategoryName, on: boolean | 'indeterminate') {
  selected.value = on === true
    ? [...selected.value, category]
    : selected.value.filter(c => c !== category)
}
</script>

<template>
  <div class="grid gap-6">
    <fieldset class="grid gap-3">
      <legend class="mb-1 text-sm font-semibold">
        Category
      </legend>
      <div v-for="category in categories" :key="category" class="flex items-center gap-3">
        <ElfCheckbox
          :id="`${props.prefix}-cat-${category}`"
          :model-value="selected.includes(category)"
          @update:model-value="toggle(category, $event)"
        />
        <ElfLabel :for="`${props.prefix}-cat-${category}`" class="flex-1 font-normal">
          {{ category }}
        </ElfLabel>
        <span class="text-xs text-muted-foreground tabular-nums">{{ counts[category] }}</span>
      </div>
    </fieldset>

    <div class="grid gap-3">
      <p :id="`${props.prefix}-price-label`" class="text-sm font-semibold">
        Price
      </p>
      <ElfSlider
        v-model="price"
        :min="priceBounds.min"
        :max="priceBounds.max"
        :step="5"
        :min-steps-between-thumbs="1"
        :thumb-labels="['Minimum price', 'Maximum price']"
      />
      <p class="text-sm text-muted-foreground tabular-nums">
        {{ formatPrice(price[0] ?? priceBounds.min) }} to {{ formatPrice(price[1] ?? priceBounds.max) }}
      </p>
    </div>

    <div class="grid gap-2">
      <p class="text-sm font-semibold">
        Rating
      </p>
      <div class="flex items-center gap-2">
        <ElfRating v-model="minRating" aria-label="Minimum rating" hoverable />
        <span class="text-sm text-muted-foreground">{{ minRating ? `${minRating}+` : 'Any' }}</span>
      </div>
    </div>
  </div>
</template>
