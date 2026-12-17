<script setup lang="ts">
import { ElfAlert, ElfAlertDescription, ElfAlertTitle } from '@xouyi/elfui'
</script>

<template>
  <div class="grid max-w-lg gap-4">
    <ElfAlert>
      <ElfAlertTitle>Heads up</ElfAlertTitle>
      <ElfAlertDescription>Registration for the spring reading challenge opens next week.</ElfAlertDescription>
    </ElfAlert>
    <ElfAlert variant="success">
      <ElfAlertTitle>Return confirmed</ElfAlertTitle>
      <ElfAlertDescription>Your books are checked in and your account is clear.</ElfAlertDescription>
    </ElfAlert>
    <ElfAlert variant="warning">
      <ElfAlertTitle>Your loan ends in 2 days</ElfAlertTitle>
      <ElfAlertDescription>Renew it online or return it to any branch before it falls due.</ElfAlertDescription>
    </ElfAlert>
    <ElfAlert variant="info">
      <ElfAlertTitle>The catalogue syncs at 18:00</ElfAlertTitle>
      <ElfAlertDescription>Changes made offline are uploaded automatically.</ElfAlertDescription>
    </ElfAlert>
    <ElfAlert variant="destructive">
      <ElfAlertTitle>Could not save the schedule</ElfAlertTitle>
      <ElfAlertDescription>Check your connection and try again.</ElfAlertDescription>
    </ElfAlert>
  </div>
</template>
