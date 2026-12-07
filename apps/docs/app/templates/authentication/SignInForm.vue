<script setup lang="ts">
import type { AuthView } from './data'
import { Fingerprint, KeyRound } from '@lucide/vue'
import { emailPattern, fakeRequest } from './data'
import PasswordInput from './PasswordInput.vue'

const emit = defineEmits<{ go: [view: AuthView] }>()

const form = reactive({ email: '', password: '', remember: true })
const submitted = ref(false)
const loading = ref(false)

const errors = computed(() => ({
  email: emailPattern.test(form.email) ? '' : 'Enter a valid email address.',
  password: form.password.length >= 8 ? '' : 'Your password has at least 8 characters.',
}))

async function submit() {
  submitted.value = true
  if (errors.value.email || errors.value.password) return
  loading.value = true
  await fakeRequest()
  loading.value = false
  emit('go', 'twofactor')
}
</script>

<template>
  <div class="grid gap-6">
    <div class="grid gap-2">
      <h1 class="text-2xl font-bold tracking-tight">
        Welcome back
      </h1>
      <p class="text-sm text-muted-foreground">
        Sign in to your Elfstream workspace.
      </p>
    </div>

    <div class="grid gap-2 sm:grid-cols-2">
      <ElfButton variant="outline" type="button" @click="toast.info('Single sign-on is not part of this demo')">
        <KeyRound aria-hidden="true" /> Single sign-on
      </ElfButton>
      <ElfButton variant="outline" type="button" @click="toast.info('Passkeys are not part of this demo')">
        <Fingerprint aria-hidden="true" /> Passkey
      </ElfButton>
    </div>

    <div class="flex items-center gap-3 text-xs text-muted-foreground">
      <ElfSeparator class="flex-1" />
      <span>or with email</span>
      <ElfSeparator class="flex-1" />
    </div>

    <form class="grid gap-5" novalidate @submit.prevent="submit">
      <ElfField label="Email" required :error="submitted ? errors.email : ''">
        <ElfFieldControl>
          <ElfInput v-model="form.email" type="email" autocomplete="email" placeholder="you@company.com" />
        </ElfFieldControl>
      </ElfField>
      <ElfField required :error="submitted ? errors.password : ''">
        <div class="flex items-center justify-between gap-2">
          <ElfFieldLabel>Password</ElfFieldLabel>
          <ElfButton variant="underline" size="sm" type="button" class="h-auto p-0" @click="emit('go', 'forgot')">
            Forgot password?
          </ElfButton>
        </div>
        <PasswordInput v-model="form.password" autocomplete="current-password" />
      </ElfField>
      <div class="flex items-center gap-3">
        <ElfCheckbox id="auth-remember" v-model="form.remember" />
        <ElfLabel for="auth-remember" class="font-normal">
          Keep me signed in on this device
        </ElfLabel>
      </div>
      <ElfButton type="submit" :loading="loading" class="w-full">
        {{ loading ? 'Signing in' : 'Sign in' }}
      </ElfButton>
    </form>

    <p class="text-center text-sm text-muted-foreground">
      New to Elfstream?
      <ElfButton variant="underline" size="sm" type="button" class="h-auto p-0" @click="emit('go', 'signup')">
        Create an account
      </ElfButton>
    </p>
  </div>
</template>
