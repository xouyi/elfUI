<script setup lang="ts">
import type { AuthView } from './data'
import { Check, ShieldCheck } from '@lucide/vue'
import ForgotForm from './ForgotForm.vue'
import { highlights, quote } from './data'
import SignInForm from './SignInForm.vue'
import SignUpForm from './SignUpForm.vue'
import TwoFactorForm from './TwoFactorForm.vue'

const view = ref<AuthView>('signin')
function pick(value: unknown) {
  if (typeof value === 'string' && value) view.value = value as AuthView
}

const tabs: Array<{ id: AuthView, label: string }> = [
  { id: 'signin', label: 'Sign in' },
  { id: 'signup', label: 'Sign up' },
  { id: 'forgot', label: 'Forgot password' },
  { id: 'twofactor', label: 'Two-factor' },
]
</script>

<template>
  <div class="grid min-h-dvh lg:grid-cols-2">
    <aside aria-label="About Elfstream" class="relative hidden overflow-hidden bg-linear-to-br from-primary/40 via-card to-accent/40 p-10 lg:pb-20 lg:sticky lg:top-0 lg:flex lg:h-dvh lg:flex-col lg:justify-between">
      <div aria-hidden="true" class="absolute -top-24 -right-24 size-96 rounded-full bg-primary/30 blur-3xl" />
      <div aria-hidden="true" class="absolute -bottom-32 -left-16 size-96 rounded-full bg-accent/40 blur-3xl" />
      <div class="relative flex items-center gap-2 text-lg font-semibold">
        <span class="flex size-9 items-center justify-center rounded-md bg-primary text-primary-foreground">
          <ShieldCheck class="size-5" aria-hidden="true" />
        </span>
        Elfstream
      </div>
      <div class="relative grid gap-8">
        <ul class="grid gap-3" role="list">
          <li v-for="h in highlights" :key="h" class="flex items-start gap-3 text-sm">
            <span class="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-(--elf-radius-pill) bg-primary text-primary-foreground">
              <Check class="size-3" aria-hidden="true" />
            </span>
            {{ h }}
          </li>
        </ul>
        <figure class="grid gap-3 border-t border-foreground/15 pt-6">
          <blockquote class="text-lg leading-relaxed">
            "{{ quote.text }}"
          </blockquote>
          <figcaption class="text-sm text-muted-foreground">
            <span class="font-medium text-foreground">{{ quote.name }}</span>, {{ quote.role }}
          </figcaption>
        </figure>
      </div>
    </aside>

    <div class="flex flex-col px-4 py-6 pb-24 sm:px-10">
      <header class="flex flex-wrap items-center justify-between gap-3">
        <span class="flex items-center gap-2 font-semibold lg:invisible">
          <span class="flex size-7 items-center justify-center rounded-md bg-primary text-primary-foreground">
            <ShieldCheck class="size-4" aria-hidden="true" />
          </span>
          Elfstream
        </span>
        <nav aria-label="Switch screen">
          <ElfToggleGroup :model-value="view" type="single" variant="outline" size="sm" class="flex-wrap justify-start" aria-label="Screen" @update:model-value="pick">
            <ElfToggleGroupItem v-for="t in tabs" :key="t.id" :value="t.id">
              {{ t.label }}
            </ElfToggleGroupItem>
          </ElfToggleGroup>
        </nav>
      </header>
      <main class="mx-auto flex w-full max-w-sm flex-1 flex-col justify-center py-8">
        <SignInForm v-if="view === 'signin'" @go="view = $event" />
        <SignUpForm v-else-if="view === 'signup'" @go="view = $event" />
        <ForgotForm v-else-if="view === 'forgot'" @go="view = $event" />
        <TwoFactorForm v-else @go="view = $event" />
      </main>
    </div>
  </div>
</template>
