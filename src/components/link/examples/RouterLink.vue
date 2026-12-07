<script setup lang="ts">
import { ElfLink } from '@xouyi/elfui'
import { defineComponent, h } from 'vue'

// Stands in for NuxtLink or RouterLink: any component that renders an anchor works with `as`.
const AppLink = defineComponent({
  props: { to: { type: String, required: true } },
  setup(props, { slots }) {
    return () => h('a', { href: props.to }, slots.default?.())
  },
})
</script>

<template>
  <p class="w-72 max-w-full text-sm leading-6">
    Open the
    <ElfLink :as="AppLink" to="#pit-checklist">pit checklist</ElfLink>
    before the robot leaves the pit.
  </p>
</template>
