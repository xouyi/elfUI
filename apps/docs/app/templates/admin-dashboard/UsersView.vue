<script setup lang="ts">
import type { DataTableColumn, DataTableRow, DataTableSorting } from '@xouyi/elfui'
import type { AdminUser, UserRole } from './data'
import { MoreHorizontal, Pencil, Plus, Trash2 } from '@lucide/vue'
import { createDataTableColumnHelper } from '@xouyi/elfui'
import { users as seed } from './data'

const dateFormat = new Intl.DateTimeFormat('en-US', { year: 'numeric', month: 'short', day: 'numeric', timeZone: 'UTC' })

const users = ref<AdminUser[]>([...seed])
const sorting = ref<DataTableSorting>([])
const search = ref('')

const roles: UserRole[] = ['Admin', 'Editor', 'Viewer']

// The cell slots type `row` as unknown; this reads the record behind it.
const userOf = (row: unknown) => (row as DataTableRow<AdminUser>).original

const col = createDataTableColumnHelper<AdminUser>()
const columns: DataTableColumn<AdminUser>[] = [
  col.accessor('name', { header: 'User' }),
  col.accessor('role', { header: 'Role' }),
  col.accessor('active', { header: 'Status' }),
  col.accessor('joined', { header: 'Joined' }),
  col.display({ id: 'actions', header: 'Actions', enableSorting: false }),
]

// Sheet form state: `editing` is the user being edited, or null when adding.
const sheetOpen = ref(false)
const editing = ref<AdminUser | null>(null)
const form = reactive({ name: '', email: '', role: '' as UserRole | '', active: true })
const submitted = ref(false)

const errors = computed(() => ({
  name: form.name.trim().length >= 2 ? '' : 'Enter a name with at least 2 characters.',
  email: /^\S[^\s@]*@\S+\.\S+$/.test(form.email) ? '' : 'Enter a valid email address.',
  role: form.role ? '' : 'Choose a role.',
}))
const valid = computed(() => !errors.value.name && !errors.value.email && !errors.value.role)

function openAdd() {
  editing.value = null
  Object.assign(form, { name: '', email: '', role: '', active: true })
  submitted.value = false
  sheetOpen.value = true
}

function openEdit(user: AdminUser) {
  editing.value = user
  Object.assign(form, { name: user.name, email: user.email, role: user.role, active: user.active })
  submitted.value = false
  sheetOpen.value = true
}

function save() {
  submitted.value = true
  if (!valid.value) return
  const role = form.role as UserRole
  if (editing.value) {
    const id = editing.value.id
    users.value = users.value.map(u => (u.id === id ? { ...u, name: form.name.trim(), email: form.email.trim(), role, active: form.active } : u))
    toast.success('User updated', { description: `${form.name.trim()} was saved.` })
  }
  else {
    users.value = [{ id: `u${Date.now()}`, name: form.name.trim(), email: form.email.trim(), role, active: form.active, joined: '2026-11-29' }, ...users.value]
    toast.success('User added', { description: `${form.name.trim()} can sign in now.` })
  }
  sheetOpen.value = false
}

// Delete confirmation.
const deleting = ref<AdminUser | null>(null)
const deleteOpen = computed({
  get: () => deleting.value !== null,
  set: (open: boolean) => {
    if (!open) deleting.value = null
  },
})

function confirmDelete() {
  const user = deleting.value
  if (!user) return
  users.value = users.value.filter(u => u.id !== user.id)
  toast.success('User deleted', { description: `${user.name} was removed.` })
  deleting.value = null
}
</script>

<template>
  <div class="grid gap-6">
    <div class="flex flex-wrap items-end justify-between gap-3">
      <div class="grid gap-1">
        <h1 class="text-2xl font-bold tracking-tight">
          Users
        </h1>
        <p class="text-sm text-muted-foreground">
          Invite teammates and manage what they can do.
        </p>
      </div>
      <ElfButton @click="openAdd">
        <Plus aria-hidden="true" /> Add user
      </ElfButton>
    </div>

    <ElfCard>
      <ElfCardContent>
        <ElfDataTable
          v-model:sorting="sorting"
          v-model:global-filter="search"
          caption="Users"
          caption-hidden
          :columns="columns"
          :data="users"
          row-key="id"
          :page-size="6"
          searchable
        >
          <template #cell-name="{ row }">
            <div class="flex items-center gap-3">
              <ElfAvatar size="sm">
                <ElfAvatarFallback :name="userOf(row).name" />
              </ElfAvatar>
              <div class="grid leading-tight">
                <span class="font-medium">{{ userOf(row).name }}</span>
                <span class="text-xs text-muted-foreground">{{ userOf(row).email }}</span>
              </div>
            </div>
          </template>
          <template #cell-role="{ value }">
            <ElfBadge :variant="value === 'Admin' ? 'default' : 'outline'">
              {{ value }}
            </ElfBadge>
          </template>
          <template #cell-active="{ value }">
            <ElfBadge :variant="value ? 'success' : 'secondary'">
              {{ value ? 'Active' : 'Suspended' }}
            </ElfBadge>
          </template>
          <template #cell-joined="{ value }">
            {{ dateFormat.format(new Date(`${value}T00:00:00Z`)) }}
          </template>
          <template #cell-actions="{ row }">
            <ElfDropdownMenu>
              <ElfDropdownMenuTrigger as-child>
                <ElfButton variant="ghost" size="icon" class="size-8" :aria-label="`Actions for ${userOf(row).name}`">
                  <MoreHorizontal aria-hidden="true" />
                </ElfButton>
              </ElfDropdownMenuTrigger>
              <ElfDropdownMenuContent align="end">
                <ElfDropdownMenuItem @select="openEdit(userOf(row))">
                  <Pencil /> Edit
                </ElfDropdownMenuItem>
                <ElfDropdownMenuSeparator />
                <ElfDropdownMenuItem @select="deleting = userOf(row)">
                  <Trash2 /> Delete
                </ElfDropdownMenuItem>
              </ElfDropdownMenuContent>
            </ElfDropdownMenu>
          </template>
          <template #empty>
            <ElfEmpty class="border-0">
              <ElfEmptyHeader>
                <ElfEmptyTitle>{{ search ? 'No user matches the search' : 'No users yet' }}</ElfEmptyTitle>
                <ElfEmptyDescription>{{ search ? 'Search looks at names and email addresses.' : 'Add the first teammate to give them access.' }}</ElfEmptyDescription>
              </ElfEmptyHeader>
              <ElfEmptyContent>
                <ElfButton v-if="search" variant="outline" size="sm" @click="search = ''">
                  Clear search
                </ElfButton>
                <ElfButton v-else size="sm" @click="openAdd">
                  Add user
                </ElfButton>
              </ElfEmptyContent>
            </ElfEmpty>
          </template>
        </ElfDataTable>
      </ElfCardContent>
    </ElfCard>

    <ElfSheet v-model:open="sheetOpen">
      <ElfSheetContent>
        <form class="flex h-full flex-col gap-5" novalidate @submit.prevent="save">
          <ElfSheetHeader>
            <ElfSheetTitle>{{ editing ? 'Edit user' : 'Add user' }}</ElfSheetTitle>
            <ElfSheetDescription>
              {{ editing ? 'Change the details and save.' : 'They get an email invitation with a sign-in link.' }}
            </ElfSheetDescription>
          </ElfSheetHeader>
          <div class="grid gap-5 px-4">
            <ElfField label="Full name" required :error="submitted ? errors.name : ''">
              <ElfFieldControl>
                <ElfInput v-model="form.name" autocomplete="off" placeholder="First and last name" />
              </ElfFieldControl>
            </ElfField>
            <ElfField label="Email" required :error="submitted ? errors.email : ''">
              <ElfFieldControl>
                <ElfInput v-model="form.email" type="email" autocomplete="off" placeholder="name@company.com" />
              </ElfFieldControl>
            </ElfField>
            <ElfField label="Role" required :error="submitted ? errors.role : ''">
              <ElfSelect v-model="form.role">
                <ElfFieldControl>
                  <ElfSelectTrigger>
                    <ElfSelectValue placeholder="Select a role" />
                  </ElfSelectTrigger>
                </ElfFieldControl>
                <ElfSelectContent>
                  <ElfSelectItem v-for="r in roles" :key="r" :value="r">
                    {{ r }}
                  </ElfSelectItem>
                </ElfSelectContent>
              </ElfSelect>
            </ElfField>
            <ElfField>
              <div class="flex items-center justify-between gap-4">
                <ElfFieldLabel>Account active</ElfFieldLabel>
                <ElfFieldControl>
                  <ElfSwitch v-model="form.active" />
                </ElfFieldControl>
              </div>
              <ElfFieldDescription>Suspended users cannot sign in.</ElfFieldDescription>
            </ElfField>
          </div>
          <ElfSheetFooter class="mt-auto">
            <ElfSheetClose as-child>
              <ElfButton type="button" variant="outline">
                Cancel
              </ElfButton>
            </ElfSheetClose>
            <ElfButton type="submit">
              {{ editing ? 'Save changes' : 'Add user' }}
            </ElfButton>
          </ElfSheetFooter>
        </form>
      </ElfSheetContent>
    </ElfSheet>

    <ElfAlertDialog v-model:open="deleteOpen">
      <ElfAlertDialogContent>
        <ElfAlertDialogHeader>
          <ElfAlertDialogTitle>Delete {{ deleting?.name }}?</ElfAlertDialogTitle>
          <ElfAlertDialogDescription>This removes their access immediately. This cannot be undone.</ElfAlertDialogDescription>
        </ElfAlertDialogHeader>
        <ElfAlertDialogFooter>
          <ElfAlertDialogCancel>Cancel</ElfAlertDialogCancel>
          <ElfAlertDialogAction @click="confirmDelete">
            Delete user
          </ElfAlertDialogAction>
        </ElfAlertDialogFooter>
      </ElfAlertDialogContent>
    </ElfAlertDialog>
  </div>
</template>
