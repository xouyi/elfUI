import type { Component } from 'vue'
import { Activity, Bell, GitBranch, Gauge, Lock, Workflow } from '@lucide/vue'

export interface NavLink { label: string, href: string, description: string }
export interface Feature { title: string, description: string, icon: Component }
export interface Plan {
  id: string
  name: string
  tagline: string
  monthly: number
  yearly: number
  features: string[]
  cta: string
  featured?: boolean
}
export interface Release { version: string, date: string, title: string, notes: string[] }

export const productLinks: NavLink[] = [
  { label: 'Live tracing', href: '#features', description: 'Follow every request across services.' },
  { label: 'Alert routing', href: '#features', description: 'Send the right page to the right person.' },
  { label: 'Cost insights', href: '#features', description: 'See what each pipeline costs per day.' },
  { label: 'Access control', href: '#features', description: 'Roles, audit trails and single sign-on.' },
]
export const resourceLinks: NavLink[] = [
  { label: 'Documentation', href: '#faq', description: 'Guides and API reference.' },
  { label: 'Changelog', href: '#changelog', description: 'What shipped in the last releases.' },
]

export const features: Feature[] = [
  { title: 'Live tracing', description: 'Follow a request through every service with a timeline that updates as events arrive.', icon: Activity },
  { title: 'Grouped alerts', description: 'Group noisy events into one incident and page the on-call engineer with context.', icon: Bell },
  { title: 'Visual pipelines', description: 'Build, version and roll back event pipelines from a single canvas.', icon: Workflow },
  { title: 'Event search', description: 'Search the events of your retention window with one query language, without managing an index.', icon: Gauge },
  { title: 'Git-native config', description: 'Review pipeline changes in pull requests and deploy them with your normal CI.', icon: GitBranch },
  { title: 'Access control', description: 'Single sign-on, field-level redaction and a complete audit log on every plan.', icon: Lock },
]

export const plans: Plan[] = [
  {
    id: 'starter',
    name: 'Starter',
    tagline: 'For side projects and small teams.',
    monthly: 0,
    yearly: 0,
    features: ['Up to 5 million events a month', '7 day retention', '2 pipelines', 'Community support'],
    cta: 'Start for free',
  },
  {
    id: 'team',
    name: 'Team',
    tagline: 'For growing products that need answers fast.',
    monthly: 49,
    yearly: 39,
    features: ['Up to 200 million events a month', '30 day retention', 'Unlimited pipelines', 'Alert routing', 'Email support'],
    cta: 'Start a 14 day trial',
    featured: true,
  },
  {
    id: 'scale',
    name: 'Scale',
    tagline: 'For companies with strict requirements.',
    monthly: 199,
    yearly: 169,
    features: ['Unlimited events', '1 year retention', 'Single sign-on and audit log', 'Dedicated support engineer', '99.99% uptime SLA'],
    cta: 'Talk to sales',
  },
]

export const releases: Release[] = [
  { version: '4.2', date: '2026-11-18', title: 'Pipelines as code', notes: ['Define pipelines in YAML next to your services.', 'Review changes in pull requests; deploy them from CI.'] },
  { version: '4.1', date: '2026-10-21', title: 'Alert grouping', notes: ['Related alerts fold into one incident.', 'The page carries the last ten events of the trace.'] },
  { version: '4.0', date: '2026-09-30', title: 'New trace timeline', notes: ['Spans stream in as they arrive.', 'Jump from a slow span to the log lines it wrote.'] },
  { version: '3.9', date: '2026-09-02', title: 'Regional workspaces', notes: ['Pick the EU or the US region when you create a workspace.', 'Data never leaves the chosen region.'] },
]

export const faqs: { value: string, question: string, answer: string }[] = [
  { value: 'trial', question: 'Is there a free trial?', answer: 'Yes. Every paid plan starts with a 14 day trial and no card is required. The Starter plan is free forever.' },
  { value: 'data', question: 'Where is my data stored?', answer: 'You choose a region when you create a workspace. Data stays in that region and is encrypted at rest and in transit.' },
  { value: 'switch', question: 'Can I change plans later?', answer: 'You can upgrade or downgrade at any time. Changes are prorated to the day, and yearly plans can be refunded within 30 days.' },
  { value: 'import', question: 'Can I bring my existing events?', answer: 'Relaywise accepts OpenTelemetry, webhooks and a simple HTTP API. A guided importer handles common log formats.' },
]
