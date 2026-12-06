<script setup lang="ts">
import type { AuthView } from './data'
import { ArrowLeft, MailCheck } from '@lucide/vue'
import { emailPattern, fakeRequest } from './data'

const emit = defineEmits<{ go: [view: AuthView] }>()

const email = ref('')
const submitted = ref(false)
const loading = ref(false)
const sent = ref(false)
const error = computed(() => (emailPattern.test(email.value) ? '' : 'Enter the email address of your account.'))

async function submit() {
  submitted.value = true
  if (error.value) return
  loading.value = true
  await fakeRequest()
  loading.value = false
  sent.value = true
  toast.success('Reset link sent', { description: `Check ${email.value} for the next step.` })
}
</script>

<template>
  <div class="grid gap-6">
    <div class="grid gap-2">
      <h1 class="text-2xl font-bold tracking-tight">
        Forgot your password?
      </h1>
      <p class="text-sm text-muted-foreground">
        Enter your email and we will send you a link to choose a new one.
      </p>
    </div>

    <ElfAlert v-if="sent" variant="success">
      <MailCheck aria-hidden="true" />
      <ElfAlertTitle>Check your inbox</ElfAlertTitle>
      <ElfAlertDescription>If an account exists for {{ email }}, the link arrives within a minute.</ElfAlertDescription>
    </ElfAlert>

    <form v-else class="grid gap-5" novalidate @submit.prevent="submit">
      <ElfField label="Email" required :error="submitted ? error : ''">
        <ElfFieldControl>
          <ElfInput v-model="email" type="email" autocomplete="email" placeholder="you@company.com" />
        </ElfFieldControl>
      </ElfField>
      <ElfButton type="submit" :loading="loading" class="w-full">
        {{ loading ? 'Sending' : 'Send reset link' }}
      </ElfButton>
    </form>

    <ElfButton variant="ghost" type="button" class="w-fit" @click="emit('go', 'signin')">
      <ArrowLeft aria-hidden="true" /> Back to sign in
    </ElfButton>
  </div>
</template>
