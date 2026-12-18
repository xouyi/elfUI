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
  <ElfNavigationMenu :viewport="false">
    <ElfNavigationMenuList>
      <ElfNavigationMenuItem>
        <ElfNavigationMenuTrigger>Studios</ElfNavigationMenuTrigger>
        <ElfNavigationMenuContent>
          <ul class="grid w-56 gap-1">
            <li>
              <ElfNavigationMenuLink href="#">
                <span class="font-medium">Pottery</span>
              </ElfNavigationMenuLink>
            </li>
            <li>
              <ElfNavigationMenuLink href="#">
                <span class="font-medium">Weaving</span>
              </ElfNavigationMenuLink>
            </li>
            <li>
              <ElfNavigationMenuLink href="#">
                <span class="font-medium">Events</span>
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
</template>
