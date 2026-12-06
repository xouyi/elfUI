<script setup lang="ts">
import { Hash, Search } from '@lucide/vue'
import { memberOf } from './data'
import type { Conversation } from './data'
import Presence from './Presence.vue'

defineProps<{ conversations: Conversation[], active: string }>()
defineEmits<{ select: [id: string], search: [] }>()
</script>

<template>
  <div class="grid gap-5 p-3">
    <ElfButton variant="outline" class="w-full justify-between text-muted-foreground" @click="$emit('search')">
      <span class="flex items-center gap-2"><Search aria-hidden="true" /> Search</span>
      <ElfKbd>Ctrl K</ElfKbd>
    </ElfButton>

    <section aria-labelledby="channels-title" class="grid gap-1">
      <h2 id="channels-title" class="px-2 text-xs font-semibold tracking-wide text-muted-foreground uppercase">
        Channels
      </h2>
      <ul class="grid gap-0.5" role="list">
        <li v-for="c in conversations.filter(x => x.kind === 'channel')" :key="c.id">
          <ElfButton variant="ghost" class="w-full justify-start gap-2" :class="active === c.id && 'bg-accent text-accent-foreground'" :aria-current="active === c.id ? 'true' : undefined" @click="$emit('select', c.id)">
            <Hash aria-hidden="true" />
            <span class="flex-1 truncate text-left" :class="c.unread > 0 && 'font-bold'">{{ c.name }}</span>
            <ElfBadge v-if="c.unread" class="px-1.5">
              {{ c.unread }}<span class="sr-only"> unread</span>
            </ElfBadge>
          </ElfButton>
        </li>
      </ul>
    </section>

    <section aria-labelledby="dm-title" class="grid gap-1">
      <h2 id="dm-title" class="px-2 text-xs font-semibold tracking-wide text-muted-foreground uppercase">
        Direct messages
      </h2>
      <ul class="grid gap-0.5" role="list">
        <li v-for="c in conversations.filter(x => x.kind === 'dm')" :key="c.id">
          <ElfButton variant="ghost" class="w-full justify-start gap-2" :class="active === c.id && 'bg-accent text-accent-foreground'" :aria-current="active === c.id ? 'true' : undefined" @click="$emit('select', c.id)">
            <Presence :name="c.name" :presence="memberOf(c.member ?? '').presence" size="sm" />
            <span class="flex-1 truncate text-left" :class="c.unread > 0 && 'font-bold'">{{ c.name }}</span>
            <ElfBadge v-if="c.unread" class="px-1.5">
              {{ c.unread }}<span class="sr-only"> unread</span>
            </ElfBadge>
          </ElfButton>
        </li>
      </ul>
    </section>
  </div>
</template>
