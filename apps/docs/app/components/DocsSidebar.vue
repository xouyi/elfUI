<script setup lang="ts">
defineProps<{ groups: NavGroup[] }>()
const emit = defineEmits<{ navigate: [] }>()
const route = useRoute()
const isActive = (path: string) => route.path.replace(/\/$/, '') === path
</script>

<template>
  <nav aria-label="Documentation" class="grid gap-6 text-sm">
    <div v-for="group in groups" :key="group.path">
      <p class="mb-2 px-3 text-sm font-semibold text-foreground">
        {{ group.title }}
      </p>
      <ul class="grid gap-0.5">
        <li v-for="item in group.items" :key="item.path">
          <NuxtLink
            :to="item.path"
            class="relative block rounded-md px-3 py-1.5 text-muted-foreground transition-colors hover:bg-accent/60 hover:text-foreground aria-[current=page]:bg-accent aria-[current=page]:font-medium aria-[current=page]:text-accent-foreground aria-[current=page]:before:absolute aria-[current=page]:before:inset-y-1.5 aria-[current=page]:before:left-0 aria-[current=page]:before:w-0.5 aria-[current=page]:before:rounded-full aria-[current=page]:before:bg-primary aria-[current=page]:before:content-['']"
            :aria-current="isActive(item.path) ? 'page' : undefined"
            @click="emit('navigate')"
          >
            {{ item.title }}
          </NuxtLink>
        </li>
      </ul>
    </div>
    <AppMascot pose="sit-read" inline :height="150" class="mx-auto mt-2" />
  </nav>
</template>
