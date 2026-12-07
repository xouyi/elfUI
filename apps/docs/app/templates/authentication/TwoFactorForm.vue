<script setup lang="ts">
import type { AuthView } from './data'
import { ArrowLeft } from '@lucide/vue'
import { fakeRequest } from './data'

const emit = defineEmits<{ go: [view: AuthView] }>()

const code = ref<Array<string | number>>([])
const submitted = ref(false)
const loading = ref(false)
const complete = computed(() => code.value.length === 6 && code.value.every(c => String(c) !== ''))
const error = computed(() => (submitted.value && !complete.value ? 'Enter all 6 digits of the code.' : ''))

async function verify() {
  submitted.value = true
  if (!complete.value) return
  loading.value = true
  await fakeRequest()
  loading.value = false
  toast.success('You are signed in', { description: 'Two-factor code accepted.' })
  code.value = []
  submitted.value = false
  emit('go', 'signin')
}

function resend() {
  toast.info('A new code is on its way')
}
</script>

<template>
  <div class="grid gap-6">
    <div class="grid gap-2">
      <h1 class="text-2xl font-bold tracking-tight">
        Two-factor authentication
      </h1>
      <p class="text-sm text-muted-foreground">
        Enter the 6-digit code from your authenticator app.
      </p>
    </div>

    <form class="grid gap-5" novalidate @submit.prevent="verify">
      <ElfField label="Verification code" :error="error">
        <ElfFieldControl>
          <ElfPinInput v-model="code" type="number" otp :invalid="!!error" @complete="verify" />
        </ElfFieldControl>
      </ElfField>
      <ElfButton type="submit" :loading="loading" class="w-full">
        {{ loading ? 'Verifying' : 'Verify and sign in' }}
      </ElfButton>
    </form>

    <p class="text-sm text-muted-foreground">
      Did not get a code?
      <ElfButton variant="underline" size="sm" type="button" class="h-auto p-0" @click="resend">
        Send a new one
      </ElfButton>
    </p>

    <ElfButton variant="ghost" type="button" class="w-fit" @click="emit('go', 'signin')">
      <ArrowLeft aria-hidden="true" /> Back to sign in
    </ElfButton>
  </div>
</template>
