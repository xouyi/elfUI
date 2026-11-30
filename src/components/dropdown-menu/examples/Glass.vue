<script setup lang="ts">
import { CreditCard, LogOut, Settings, User } from '@lucide/vue'
import {
  ElfButton,
  ElfDropdownMenu,
  ElfDropdownMenuContent,
  ElfDropdownMenuItem,
  ElfDropdownMenuLabel,
  ElfDropdownMenuSeparator,
  ElfDropdownMenuTrigger,
} from '@xouyi/elfui'
</script>

<template>
  <div class="relative isolate w-full max-w-xl min-h-72 overflow-hidden rounded-xl p-6">
    <div aria-hidden="true" class="absolute inset-0 -z-10 bg-linear-to-br from-primary via-accent to-success" />
    <div aria-hidden="true" class="absolute -top-8 -left-8 -z-10 size-40 rounded-full bg-warning opacity-80 blur-2xl" />
    <div aria-hidden="true" class="absolute -right-6 -bottom-10 -z-10 size-44 rounded-full bg-destructive opacity-70 blur-2xl" />
    <ElfDropdownMenu>
      <ElfDropdownMenuTrigger as-child>
        <ElfButton glass>
          My account
        </ElfButton>
      </ElfDropdownMenuTrigger>
      <ElfDropdownMenuContent glass class="w-56" align="start">
        <ElfDropdownMenuLabel>Signed in as ayse</ElfDropdownMenuLabel>
        <ElfDropdownMenuItem>
          <User /> Profile
        </ElfDropdownMenuItem>
        <ElfDropdownMenuItem>
          <CreditCard /> Billing
        </ElfDropdownMenuItem>
        <ElfDropdownMenuItem>
          <Settings /> Settings
        </ElfDropdownMenuItem>
        <ElfDropdownMenuSeparator />
        <ElfDropdownMenuItem variant="destructive">
          <LogOut /> Sign out
        </ElfDropdownMenuItem>
      </ElfDropdownMenuContent>
    </ElfDropdownMenu>
  </div>
</template>
