<script setup lang="ts">
import { members } from './data'
import Presence from './Presence.vue'
</script>

<template>
  <div class="grid gap-4 p-4">
    <h2 class="text-sm font-semibold">
      Members <span class="font-normal text-muted-foreground">({{ members.length }})</span>
    </h2>
    <ul class="grid gap-3" role="list">
      <li v-for="mem in members" :key="mem.id" class="flex items-center gap-3">
        <Presence :name="mem.name" :presence="mem.presence" />
        <div class="min-w-0">
          <p class="truncate text-sm font-medium">
            {{ mem.name }}
          </p>
          <p class="truncate text-xs text-muted-foreground">
            {{ mem.role }}
          </p>
        </div>
      </li>
    </ul>
  </div>
</template>
