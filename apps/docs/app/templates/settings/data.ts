import type { Component } from 'vue'
import { Bell, CreditCard, Palette, ShieldAlert, ShieldCheck, User } from '@lucide/vue'

export type SettingsTab = 'profile' | 'account' | 'notifications' | 'appearance' | 'billing' | 'danger'

export const tabs: Array<{ id: SettingsTab, label: string, icon: Component }> = [
  { id: 'profile', label: 'Profile', icon: User },
  { id: 'account', label: 'Account', icon: ShieldCheck },
  { id: 'notifications', label: 'Notifications', icon: Bell },
  { id: 'appearance', label: 'Appearance', icon: Palette },
  { id: 'billing', label: 'Billing', icon: CreditCard },
  { id: 'danger', label: 'Danger zone', icon: ShieldAlert },
]

export const emailPattern = /^\S[^\s@]*@\S+\.\S+$/

export interface NotificationSetting {
  id: string
  title: string
  description: string
  email: boolean
}

export const notificationSettings: NotificationSetting[] = [
  { id: 'mentions', title: 'Mentions and replies', description: 'When someone mentions you or replies to your comment.', email: true },
  { id: 'assigned', title: 'Assigned to me', description: 'When a task or review is assigned to you.', email: true },
  { id: 'digest', title: 'Weekly digest', description: 'A Monday summary of what happened in your workspace.', email: false },
  { id: 'billing', title: 'Billing and invoices', description: 'Receipts, failed payments and plan changes.', email: true },
  { id: 'product', title: 'Product news', description: 'New features and occasional tips from the Elfstream team.', email: false },
]

export interface Invoice {
  id: string
  date: string
  amount: number
  status: 'Paid' | 'Open' | 'Void'
}

export const invoices: Invoice[] = [
  { id: 'INV-2026-011', date: '2026-11-01', amount: 99, status: 'Paid' },
  { id: 'INV-2026-010', date: '2026-10-01', amount: 99, status: 'Paid' },
  { id: 'INV-2026-009', date: '2026-09-01', amount: 99, status: 'Paid' },
  { id: 'INV-2026-008', date: '2026-08-01', amount: 84, status: 'Void' },
  { id: 'INV-2026-007', date: '2026-07-01', amount: 99, status: 'Paid' },
]

export const themeLabels: Record<string, string> = {
  elf: 'Elf',
  nova: 'Nova',
  darkelf: 'Dark elf',
  moonelf: 'Moon elf',
  vampirelf: 'Vampire elf',
  highelf: 'High elf',
  woodelf: 'Wood elf',
  seaelf: 'Sea elf',
  sunelf: 'Sun elf',
  snowelf: 'Snow elf',
  forestelf: 'Forest elf',
  bloomelf: 'Bloom elf',
  scrollelf: 'Scroll elf',
}
