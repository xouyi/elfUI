<script setup lang="ts">
import type { AuthView } from './data'
import { emailPattern, fakeRequest } from './data'
import PasswordInput from './PasswordInput.vue'

const emit = defineEmits<{ go: [view: AuthView] }>()

const form = reactive({ name: '', email: '', password: '', terms: false })
const submitted = ref(false)
const loading = ref(false)

const strength = computed(() => {
  const p = form.password
  return [p.length >= 8, /[A-Z]/.test(p), /\d/.test(p), /[^A-Z0-9]/i.test(p)].filter(Boolean).length
})
const strengthLabel = computed(() => ['Too weak', 'Weak', 'Fair', 'Good', 'Strong'][strength.value])

const errors = computed(() => ({
  name: form.name.trim().length >= 2 ? '' : 'Enter your full name.',
  email: emailPattern.test(form.email) ? '' : 'Enter a valid email address.',
  password: strength.value >= 3 ? '' : 'Use 8+ characters with a capital letter, a number or a symbol.',
  terms: form.terms ? '' : 'You need to accept the terms to continue.',
}))
const valid = computed(() => Object.values(errors.value).every(e => !e))

async function submit() {
  submitted.value = true
  if (!valid.value) return
  loading.value = true
  await fakeRequest()
  loading.value = false
  toast.success('Account created', { description: `Welcome to Elfstream, ${form.name.trim().split(' ')[0]}.` })
  emit('go', 'signin')
}
</script>

<template>
  <div class="grid gap-6">
    <div class="grid gap-2">
      <h1 class="text-2xl font-bold tracking-tight">
        Create your account
      </h1>
      <p class="text-sm text-muted-foreground">
        Free for 14 days. No credit card needed.
      </p>
    </div>

    <form class="grid gap-5" novalidate @submit.prevent="submit">
      <ElfField label="Full name" required :error="submitted ? errors.name : ''">
        <ElfFieldControl>
          <ElfInput v-model="form.name" autocomplete="name" placeholder="Your name" />
        </ElfFieldControl>
      </ElfField>
      <ElfField label="Work email" required :error="submitted ? errors.email : ''">
        <ElfFieldControl>
          <ElfInput v-model="form.email" type="email" autocomplete="email" placeholder="you@company.com" />
        </ElfFieldControl>
      </ElfField>
      <ElfField label="Password" required :error="submitted ? errors.password : ''">
        <PasswordInput v-model="form.password" autocomplete="new-password" />
        <div class="mt-1 flex items-center gap-2" aria-live="polite">
          <ElfProgress :model-value="strength * 25" aria-label="Password strength" class="h-1.5 flex-1" />
          <span class="w-16 text-right text-xs text-muted-foreground">{{ form.password ? strengthLabel : '' }}</span>
        </div>
      </ElfField>
      <ElfField required :invalid="submitted && !!errors.terms">
        <div class="flex items-center gap-3">
          <ElfFieldControl>
            <ElfCheckbox v-model="form.terms" />
          </ElfFieldControl>
          <ElfFieldLabel class="font-normal">
            I agree to the terms of service and privacy policy
          </ElfFieldLabel>
        </div>
        <ElfFieldError v-if="submitted && errors.terms">
          {{ errors.terms }}
        </ElfFieldError>
      </ElfField>
      <ElfButton type="submit" :loading="loading" class="w-full">
        {{ loading ? 'Creating account' : 'Create account' }}
      </ElfButton>
    </form>

    <p class="text-center text-sm text-muted-foreground">
      Already have an account?
      <ElfButton variant="underline" size="sm" type="button" class="h-auto p-0" @click="emit('go', 'signin')">
        Sign in
      </ElfButton>
    </p>
  </div>
</template>
