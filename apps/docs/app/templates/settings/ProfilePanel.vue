<script setup lang="ts">
const props = defineProps<{ glass: boolean }>()

const profile = reactive({ name: 'Ada Whitfield', username: 'adaw' })
const website = ref('https://example.com/ada')
const bio = ref('Operations lead. I keep the workspace tidy and the invoices on time.')
const files = ref<File[]>([])
const submitted = ref(false)
const avatarUrl = ref('')

watch(files, (list) => {
  if (avatarUrl.value) URL.revokeObjectURL(avatarUrl.value)
  const file = list[0]
  avatarUrl.value = file ? URL.createObjectURL(file) : ''
})
onBeforeUnmount(() => {
  if (avatarUrl.value) URL.revokeObjectURL(avatarUrl.value)
})

const errors = computed(() => ({
  name: profile.name.trim() ? '' : 'Your name is required.',
  username: /^[a-z0-9_]{3,20}$/.test(profile.username) ? '' : 'Use 3 to 20 lowercase letters, numbers or underscores.',
  website: !website.value || /^https?:\/\/\S+\.\S+/.test(website.value) ? '' : 'Enter a full link starting with https://.',
}))

function save() {
  submitted.value = true
  if (errors.value.name || errors.value.username || errors.value.website) return
  toast.success('Profile saved', { description: 'Your changes are visible to your team.' })
}
</script>

<template>
  <ElfCard :glass="props.glass">
    <ElfCardHeader>
      <ElfCardTitle as="h2">
        Profile
      </ElfCardTitle>
      <ElfCardDescription>This is how teammates see you across Elfstream.</ElfCardDescription>
    </ElfCardHeader>
    <form novalidate @submit.prevent="save">
      <ElfCardContent class="grid gap-6">
        <div class="flex flex-wrap items-center gap-4">
          <ElfAvatar size="xl">
            <ElfAvatarImage v-if="avatarUrl" :src="avatarUrl" alt="Your new profile photo" />
            <ElfAvatarFallback :name="profile.name" />
          </ElfAvatar>
          <div class="grid gap-2">
            <ElfFileUpload v-model="files" variant="button" accept="image/*" choose-label="Upload photo" />
            <p class="text-xs text-muted-foreground">
              PNG or JPG, up to 2 MB.
            </p>
          </div>
        </div>
        <div class="grid gap-5 sm:grid-cols-2">
          <ElfField label="Full name" required :error="submitted ? errors.name : ''">
            <ElfFieldControl>
              <ElfInput v-model="profile.name" autocomplete="name" />
            </ElfFieldControl>
          </ElfField>
          <ElfField label="Username" required :error="submitted ? errors.username : ''">
            <ElfFieldControl>
              <ElfInput v-model="profile.username" autocomplete="username" />
            </ElfFieldControl>
          </ElfField>
        </div>
        <ElfField label="Website" :error="submitted ? errors.website : ''">
          <ElfFieldControl>
            <ElfInput v-model="website" inputmode="url" placeholder="https://" />
          </ElfFieldControl>
        </ElfField>
        <ElfField label="Bio" description="A short line about you. Shown on your profile card.">
          <ElfFieldControl>
            <ElfTextarea v-model="bio" :rows="3" />
          </ElfFieldControl>
        </ElfField>
      </ElfCardContent>
      <ElfCardFooter class="mt-6 justify-end gap-2">
        <ElfButton type="submit">
          Save changes
        </ElfButton>
      </ElfCardFooter>
    </form>
  </ElfCard>
</template>
