<script setup lang="ts">
import { CornerUpLeft, FileText, SmilePlus } from '@lucide/vue'
import { memberOf } from './data'
import type { Message } from './data'
import Presence from './Presence.vue'

const props = defineProps<{ message: Message, parent?: Message, grouped: boolean }>()
defineEmits<{ react: [emoji: string], reply: [] }>()

const author = computed(() => memberOf(props.message.author))
</script>

<template>
  <article class="group relative flex gap-3 rounded-md px-2 py-1 hover:bg-muted/50 focus-within:bg-muted/50" :class="grouped ? 'pt-0' : 'pt-2'" :aria-label="`${author.name} at ${message.time}`">
    <div class="w-10 shrink-0">
      <Presence v-if="!grouped" :name="author.name" :presence="author.presence" size="lg" />
      <span v-else class="block pt-1 text-right text-[0.65rem] text-muted-foreground opacity-0 group-hover:opacity-100 group-focus-within:opacity-100" aria-hidden="true">{{ message.time }}</span>
    </div>
    <div class="grid min-w-0 flex-1 gap-1">
      <p v-if="!grouped" class="flex items-baseline gap-2 text-sm">
        <span class="font-semibold">{{ author.name }}</span>
        <span class="text-xs text-muted-foreground">{{ message.time }}</span>
      </p>
      <blockquote v-if="parent" class="flex items-start gap-2 border-l-2 border-primary pl-2 text-xs text-muted-foreground">
        <CornerUpLeft class="mt-0.5 size-3 shrink-0" aria-hidden="true" />
        <span class="line-clamp-1"><span class="font-medium">{{ memberOf(parent.author).name }}:</span> {{ parent.text }}</span>
      </blockquote>
      <p class="text-sm break-words">
        {{ message.text }}
      </p>
      <div v-if="message.attachment" class="flex w-fit max-w-full items-center gap-3 rounded-md border bg-card px-3 py-2 text-card-foreground">
        <FileText class="size-5 shrink-0 text-muted-foreground" aria-hidden="true" />
        <div class="min-w-0 text-sm">
          <p class="truncate font-medium">
            {{ message.attachment.name }}
          </p>
          <p class="text-xs text-muted-foreground">
            {{ message.attachment.size }}
          </p>
        </div>
      </div>
      <ul v-if="message.reactions.length" class="flex flex-wrap items-center gap-1" role="list">
        <li v-for="r in message.reactions" :key="r.emoji">
          <ElfToggle :model-value="r.mine" size="sm" variant="outline" class="h-6 min-w-0 gap-1 px-2 text-xs" :aria-label="`${r.emoji} ${r.count} reactions`" @update:model-value="$emit('react', r.emoji)">
            <span aria-hidden="true">{{ r.emoji }}</span>
            <span class="tabular-nums" aria-hidden="true">{{ r.count }}</span>
          </ElfToggle>
        </li>
      </ul>
    </div>
    <div class="absolute -top-3 right-2 flex rounded-md border bg-popover p-0.5 text-popover-foreground opacity-0 shadow-sm group-hover:opacity-100 group-focus-within:opacity-100 focus-within:opacity-100">
      <!-- elfui-audit-disable-next-line emoji-in-template -->
      <ElfButton variant="ghost" size="icon" class="size-7" aria-label="React with thumbs up" @click="$emit('react', '👍')">
        <SmilePlus aria-hidden="true" />
      </ElfButton>
      <ElfButton variant="ghost" size="icon" class="size-7" aria-label="Reply" @click="$emit('reply')">
        <CornerUpLeft aria-hidden="true" />
      </ElfButton>
    </div>
  </article>
</template>
