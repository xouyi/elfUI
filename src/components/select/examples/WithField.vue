<script setup lang="ts">
import { ElfButton, ElfField, ElfFieldControl, ElfSelect, ElfSelectContent, ElfSelectItem, ElfSelectTrigger, ElfSelectValue } from '@xouyi/elfui'
import { ref } from 'vue'

const role = ref('')
const submitted = ref(false)
const sent = ref(false)

function submit() {
  submitted.value = true
  sent.value = role.value !== ''
}
</script>

<template>
  <form class="grid w-80 gap-5" novalidate @submit.prevent="submit">
    <ElfField
      label="Role"
      description="Pick the role you will fill at the festival."
      required
      :error="submitted && !role ? 'Choose a role.' : ''"
    >
      <ElfSelect v-model="role">
        <ElfFieldControl>
          <ElfSelectTrigger>
            <ElfSelectValue placeholder="Select a role" />
          </ElfSelectTrigger>
        </ElfFieldControl>
        <ElfSelectContent>
          <ElfSelectItem value="usher">
            Usher
          </ElfSelectItem>
          <ElfSelectItem value="projectionist">
            Projectionist
          </ElfSelectItem>
          <ElfSelectItem value="host">
            Host
          </ElfSelectItem>
          <ElfSelectItem value="ticketing">
            Ticketing
          </ElfSelectItem>
        </ElfSelectContent>
      </ElfSelect>
    </ElfField>
    <ElfButton type="submit" class="w-fit">
      Save role
    </ElfButton>
    <p v-if="sent" role="status" class="text-sm text-muted-foreground">
      Role saved: {{ role }}.
    </p>
  </form>
</template>
