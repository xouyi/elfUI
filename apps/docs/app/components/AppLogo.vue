<script setup lang="ts">
// The ElfUI logo (brand/elfui-horizontal.svg): the slanted elf-eye symbol and the drawn "ElfUI" wordmark. Both are paths,
// never re-typed in a font. At header size the symbol uses the small cut (wider pupil, brand/elfui-symbol-small.svg).
// The symbol takes the theme's primary colour and the wordmark the foreground colour, as the brand guide allows.
withDefaults(defineProps<{ withText?: boolean }>(), { withText: true })
</script>

<template>
  <span class="inline-flex items-center">
    <svg
      v-if="withText"
      class="h-9 w-auto shrink-0"
      viewBox="0 0 546 256"
      aria-hidden="true"
    >
      <path
        class="fill-primary"
        transform="rotate(-15 128 128)"
        fill-rule="evenodd"
        d="M12.92 131.20A6 6 0 0 1 12.92 124.80A136 136 0 0 1 243.08 124.80A6 6 0 0 1 243.08 131.20A136 136 0 0 1 12.92 131.20ZM128 78A54 54 0 0 1 128 178A54 54 0 0 1 128 78Z"
      />
      <g transform="translate(272 80) scale(.96)">
        <path
          class="fill-foreground"
          d="M0 0H58V16H16V42H52V58H16V84H58V100H0ZM72 0H88V100H72ZM110 100V28A28 28 0 0 1 138 0H146V16H138A12 12 0 0 0 126 28V100ZM100 34H144V50H100ZM160 0V62A38 38 0 0 0 236 62V0H220V62A22 22 0 0 1 176 62V0ZM252 0H268V100H252Z"
        />
      </g>
    </svg>
    <svg
      v-else
      class="size-7 shrink-0"
      viewBox="0 0 256 256"
      aria-hidden="true"
    >
      <path
        class="fill-primary"
        transform="rotate(-15 128 128)"
        fill-rule="evenodd"
        d="M12.92 131.20A6 6 0 0 1 12.92 124.80A136 136 0 0 1 243.08 124.80A6 6 0 0 1 243.08 131.20A136 136 0 0 1 12.92 131.20ZM128 78A54 54 0 0 1 128 178A54 54 0 0 1 128 78Z"
      />
    </svg>
    <span class="sr-only">ElfUI</span>
  </span>
</template>
