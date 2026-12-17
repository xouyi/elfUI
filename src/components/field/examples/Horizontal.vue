<script setup lang="ts">
import { ElfField, ElfFieldControl, ElfInput } from '@xouyi/elfui'
</script>

<template>
  <div class="grid w-full max-w-xl gap-5">
    <ElfField label="Display name" description="Visible to other members." orientation="horizontal">
      <ElfFieldControl>
        <ElfInput model-value="Ayşe Demir" />
      </ElfFieldControl>
    </ElfField>
    <ElfField label="Member ID" description="Assigned by the club admin." orientation="horizontal" disabled>
      <ElfFieldControl>
        <ElfInput model-value="MBR-20418-014" />
      </ElfFieldControl>
    </ElfField>
  </div>
</template>
