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
export interface Testimonial { quote: string, name: string, role: string }
export interface FooterColumn { title: string, links: string[] }

export const productLinks: NavLink[] = [
  { label: 'Live tracing', href: '#features', description: 'Follow every request across services.' },
  { label: 'Alert routing', href: '#features', description: 'Send the right page to the right person.' },
  { label: 'Cost insights', href: '#features', description: 'See what each pipeline costs per day.' },
  { label: 'Access control', href: '#features', description: 'Roles, audit trails and single sign-on.' },
]
export const resourceLinks: NavLink[] = [
  { label: 'Documentation', href: '#faq', description: 'Guides and API reference.' },
  { label: 'Customer stories', href: '#testimonials', description: 'How teams run Relaywise.' },
  { label: 'Changelog', href: '#faq', description: 'What shipped this month.' },
]

export const logos = ['Northwind Labs', 'Brightpath', 'Quillworks', 'Orbitly', 'Hexagrid', 'Mosaic IO']

export const features: Feature[] = [
  { title: 'Live tracing', description: 'Follow a request through every service with a timeline that updates as events arrive.', icon: Activity },
  { title: 'Smart alerts', description: 'Group noisy events into one incident and page the on-call engineer with context.', icon: Bell },
  { title: 'Visual pipelines', description: 'Build, version and roll back event pipelines from a single canvas.', icon: Workflow },
  { title: 'Sub-second queries', description: 'Search billions of events in under a second without managing an index.', icon: Gauge },
  { title: 'Git-native config', description: 'Review pipeline changes in pull requests and deploy them with your normal CI.', icon: GitBranch },
  { title: 'Secure by default', description: 'Single sign-on, field-level redaction and a complete audit log on every plan.', icon: Lock },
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

export const testimonials: Testimonial[] = [
  { quote: 'We cut our mean time to resolution in half in the first month. The timeline view alone paid for the subscription.', name: 'Priya Nair', role: 'Staff engineer, Northwind Labs' },
  { quote: 'Pipelines in pull requests changed how we work. Every change is reviewed, and rollbacks take seconds.', name: 'Jonas Becker', role: 'Platform lead, Brightpath' },
  { quote: 'Relaywise replaced three tools for us. Our on-call rotation is calmer and the bills are lower.', name: 'Aylin Demir', role: 'Head of infrastructure, Quillworks' },
  { quote: 'Setup took an afternoon. The support team answered our security questionnaire in a day.', name: 'Marcus Webb', role: 'CTO, Orbitly' },
]

export const faqs: { value: string, question: string, answer: string }[] = [
  { value: 'trial', question: 'Is there a free trial?', answer: 'Yes. Every paid plan starts with a 14 day trial and no card is required. The Starter plan is free forever.' },
  { value: 'data', question: 'Where is my data stored?', answer: 'You choose a region when you create a workspace. Data stays in that region and is encrypted at rest and in transit.' },
  { value: 'switch', question: 'Can I change plans later?', answer: 'You can upgrade or downgrade at any time. Changes are prorated to the day, and yearly plans can be refunded within 30 days.' },
  { value: 'import', question: 'Can I bring my existing events?', answer: 'Relaywise accepts OpenTelemetry, webhooks and a simple HTTP API. A guided importer handles common log formats.' },
]

export const footerColumns: FooterColumn[] = [
  { title: 'Product', links: ['Features', 'Pricing', 'Changelog', 'Status'] },
  { title: 'Company', links: ['About', 'Careers', 'Press', 'Contact'] },
  { title: 'Resources', links: ['Documentation', 'Guides', 'API reference', 'Community'] },
  { title: 'Legal', links: ['Privacy', 'Terms', 'Security', 'Cookies'] },
]
