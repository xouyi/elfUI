<script setup lang="ts">
import { Eye, EyeOff } from '@lucide/vue'
import { emailPattern } from './data'

const props = defineProps<{ glass: boolean }>()

const emailForm = reactive({ email: 'ada@example.com' })
const emailSubmitted = ref(false)
const emailError = computed(() => (emailPattern.test(emailForm.email) ? '' : 'Enter a valid email address.'))

const pw = reactive({ current: '', next: '', confirm: '' })
const shown = ref(false)
const pwSubmitted = ref(false)
const pwErrors = computed(() => ({
  current: pw.current ? '' : 'Enter your current password.',
  next: pw.next.length >= 8 ? '' : 'Use at least 8 characters.',
  confirm: pw.confirm === pw.next && pw.confirm ? '' : 'The passwords do not match.',
}))

function saveEmail() {
  emailSubmitted.value = true
  if (emailError.value) return
  toast.success('Verification sent', { description: `Confirm ${emailForm.email} to finish the change.` })
}

function savePassword() {
  pwSubmitted.value = true
  if (pwErrors.value.current || pwErrors.value.next || pwErrors.value.confirm) return
  toast.success('Password updated')
  Object.assign(pw, { current: '', next: '', confirm: '' })
  pwSubmitted.value = false
}
</script>

<template>
  <div class="grid gap-6">
    <ElfCard :glass="props.glass">
      <ElfCardHeader>
        <ElfCardTitle as="h2">
          Email address
        </ElfCardTitle>
        <ElfCardDescription>Used to sign in and to receive receipts.</ElfCardDescription>
      </ElfCardHeader>
      <form novalidate @submit.prevent="saveEmail">
        <ElfCardContent>
          <ElfField label="Email" required :error="emailSubmitted ? emailError : ''" class="max-w-md">
            <ElfFieldControl>
              <ElfInput v-model="emailForm.email" type="email" autocomplete="email" />
            </ElfFieldControl>
          </ElfField>
        </ElfCardContent>
        <ElfCardFooter class="mt-6 justify-end">
          <ElfButton type="submit">
            Update email
          </ElfButton>
        </ElfCardFooter>
      </form>
    </ElfCard>

    <ElfCard :glass="props.glass">
      <ElfCardHeader>
        <ElfCardTitle as="h2">
          Password
        </ElfCardTitle>
        <ElfCardDescription>Choose a long, unique password you do not use elsewhere.</ElfCardDescription>
      </ElfCardHeader>
      <form novalidate @submit.prevent="savePassword">
        <ElfCardContent class="grid max-w-md gap-5">
          <ElfField label="Current password" required :error="pwSubmitted ? pwErrors.current : ''">
            <ElfFieldControl>
              <ElfInput v-model="pw.current" :type="shown ? 'text' : 'password'" autocomplete="current-password" />
            </ElfFieldControl>
          </ElfField>
          <ElfField label="New password" required :error="pwSubmitted ? pwErrors.next : ''">
            <ElfInputGroup>
              <ElfFieldControl>
                <ElfInput v-model="pw.next" :type="shown ? 'text' : 'password'" autocomplete="new-password" />
              </ElfFieldControl>
              <ElfInputGroupAddon align="end">
                <ElfInputGroupButton size="icon-xs" :aria-label="shown ? 'Hide passwords' : 'Show passwords'" :aria-pressed="shown" @click="shown = !shown">
                  <EyeOff v-if="shown" aria-hidden="true" />
                  <Eye v-else aria-hidden="true" />
                </ElfInputGroupButton>
              </ElfInputGroupAddon>
            </ElfInputGroup>
          </ElfField>
          <ElfField label="Confirm new password" required :error="pwSubmitted ? pwErrors.confirm : ''">
            <ElfFieldControl>
              <ElfInput v-model="pw.confirm" :type="shown ? 'text' : 'password'" autocomplete="new-password" />
            </ElfFieldControl>
          </ElfField>
        </ElfCardContent>
        <ElfCardFooter class="mt-6 justify-end">
          <ElfButton type="submit">
            Change password
          </ElfButton>
        </ElfCardFooter>
      </form>
    </ElfCard>
  </div>
</template>
