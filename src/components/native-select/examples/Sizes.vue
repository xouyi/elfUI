<script setup lang="ts">
import { ElfNativeSelect, ElfNativeSelectOption } from '@xouyi/elfui'

const sizes = ['sm', 'default', 'lg'] as const
</script>

<template>
  <div class="flex w-56 flex-col gap-3">
    <ElfNativeSelect v-for="size in sizes" :key="size" :size="size" :aria-label="`Ride length, ${size}`">
      <ElfNativeSelectOption value="short">
        Short ride
      </ElfNativeSelectOption>
      <ElfNativeSelectOption value="long">
        Long ride
      </ElfNativeSelectOption>
    </ElfNativeSelect>
  </div>
</template>
