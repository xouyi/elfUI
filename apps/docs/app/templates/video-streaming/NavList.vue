<script setup lang="ts">
import { Flame, House, PlaySquare } from '@lucide/vue'
import { navItems } from './data'
import type { NavItem } from './data'

defineProps<{ active: NavItem['key'], subscriptions: string[] }>()
defineEmits<{ select: [key: NavItem['key']], channel: [name: string] }>()

const icons = { home: House, trending: Flame, subscriptions: PlaySquare }
</script>

<template>
  <div class="grid gap-6 p-3">
    <ul class="grid gap-1" role="list">
      <li v-for="item in navItems" :key="item.key">
        <ElfButton
          variant="ghost"
          class="w-full justify-start"
          :class="active === item.key && 'bg-accent text-accent-foreground'"
          :aria-current="active === item.key ? 'page' : undefined"
          @click="$emit('select', item.key)"
        >
          <component :is="icons[item.key]" aria-hidden="true" />
          {{ item.label }}
        </ElfButton>
      </li>
    </ul>
    <div v-if="subscriptions.length" class="grid gap-2">
      <h2 class="px-3 text-xs font-semibold tracking-wide text-muted-foreground uppercase">
        Subscribed
      </h2>
      <ul class="grid gap-1" role="list">
        <li v-for="name in subscriptions" :key="name">
          <ElfButton variant="ghost" class="w-full justify-start" @click="$emit('channel', name)">
            <ElfAvatar size="sm" aria-hidden="true">
              <ElfAvatarFallback :name="name" />
            </ElfAvatar>
            <span class="truncate">{{ name }}</span>
          </ElfButton>
        </li>
      </ul>
    </div>
  </div>
</template>
