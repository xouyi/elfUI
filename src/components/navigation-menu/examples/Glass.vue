<script setup lang="ts">
import {
  ElfNavigationMenu,
  ElfNavigationMenuContent,
  ElfNavigationMenuItem,
  ElfNavigationMenuLink,
  ElfNavigationMenuList,
  ElfNavigationMenuTrigger,
} from '@xouyi/elfui'
</script>

<template>
  <div class="relative isolate w-full max-w-xl min-h-60 overflow-hidden rounded-xl p-6">
    <div aria-hidden="true" class="absolute inset-0 -z-10 bg-linear-to-br from-primary via-accent to-success" />
    <div aria-hidden="true" class="absolute -top-8 -left-8 -z-10 size-40 rounded-full bg-warning opacity-80 blur-2xl" />
    <div aria-hidden="true" class="absolute -right-6 -bottom-10 -z-10 size-44 rounded-full bg-destructive opacity-70 blur-2xl" />
    <div class="w-fit rounded-md bg-card p-1">
      <ElfNavigationMenu glass>
        <ElfNavigationMenuList>
          <ElfNavigationMenuItem>
            <ElfNavigationMenuTrigger>Getting started</ElfNavigationMenuTrigger>
            <ElfNavigationMenuContent>
              <ul class="grid w-64 gap-1">
                <li>
                  <ElfNavigationMenuLink href="#">
                    <span class="font-medium">Installation</span>
                    <span class="text-muted-foreground">Add the package and a theme.</span>
                  </ElfNavigationMenuLink>
                </li>
                <li>
                  <ElfNavigationMenuLink href="#">
                    <span class="font-medium">Theming</span>
                    <span class="text-muted-foreground">Tokens, themes and radius.</span>
                  </ElfNavigationMenuLink>
                </li>
              </ul>
            </ElfNavigationMenuContent>
          </ElfNavigationMenuItem>
          <ElfNavigationMenuItem>
            <ElfNavigationMenuLink href="#" variant="trigger">
              Contact
            </ElfNavigationMenuLink>
          </ElfNavigationMenuItem>
        </ElfNavigationMenuList>
      </ElfNavigationMenu>
    </div>
  </div>
</template>
