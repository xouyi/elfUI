export type Folder = 'inbox' | 'starred' | 'sent' | 'drafts' | 'archive' | 'trash'
export type MailLabel = 'Work' | 'Personal' | 'Travel' | 'Finance'

export interface Mail {
  id: string
  from: string
  address: string
  subject: string
  preview: string
  body: string[]
  /** ISO timestamp in UTC. */
  date: string
  read: boolean
  starred: boolean
  folder: Exclude<Folder, 'starred'>
  labels: MailLabel[]
}

export const labelVariant: Record<MailLabel, 'default' | 'secondary' | 'success' | 'warning' | 'info' | 'outline'> = {
  Work: 'info',
  Personal: 'success',
  Travel: 'warning',
  Finance: 'secondary',
}

export const labelDot: Record<MailLabel, string> = {
  Work: 'bg-info',
  Personal: 'bg-success',
  Travel: 'bg-warning',
  Finance: 'bg-muted-foreground',
}

export const labels: MailLabel[] = ['Work', 'Personal', 'Travel', 'Finance']

export const initialMails: Mail[] = [
  { id: 'm1', from: 'Marta Okafor', address: 'marta@northwind.example', subject: 'Q4 roadmap review on Thursday', preview: 'I moved the review to 10:00 so the design team can join. Could you share the latest draft before then?', body: ['Hi Ada,', 'I moved the roadmap review to Thursday at 10:00 so the design team can join. Could you share the latest draft before then? I would like to read it on the train.', 'Two things I want to settle: the order of the analytics work and whether we pull the export feature into December.', 'Thanks,\nMarta'], date: '2026-12-05T08:42:00Z', read: false, starred: true, folder: 'inbox', labels: ['Work'] },
  { id: 'm2', from: 'Kestrel Air', address: 'bookings@kestrel.example', subject: 'Your itinerary: Istanbul to Lisbon', preview: 'Your trip on 14 January is confirmed. Check in opens 24 hours before departure.', body: ['Your trip is confirmed.', 'Flight KA 412, 14 January, departing 07:15 and arriving 10:05. Check in opens 24 hours before departure and baggage drop closes 45 minutes before.', 'Manage your booking any time from the app.'], date: '2026-12-05T06:10:00Z', read: false, starred: false, folder: 'inbox', labels: ['Travel'] },
  { id: 'm3', from: 'Juniper Billing', address: 'billing@juniper.example', subject: 'Invoice INV-2026-011 is ready', preview: 'Your November invoice for 99.00 USD is ready. It will be charged to the card ending 4242 on Dec 1.', body: ['Hello,', 'Your November invoice for 99.00 USD is ready. It was charged to the card ending 4242. You can download a PDF receipt from the billing page.', 'Questions about a line item? Just reply to this email.'], date: '2026-12-04T17:25:00Z', read: true, starred: false, folder: 'inbox', labels: ['Finance'] },
  { id: 'm4', from: 'Leo Brandt', address: 'leo@example.com', subject: 'Saturday hike?', preview: 'The forecast looks clear for Saturday. Thinking of the ridge trail, about four hours round trip.', body: ['Hey Ada,', 'The forecast looks clear for Saturday. I was thinking of the ridge trail, about four hours round trip, leaving at 8. Bring the thin jacket, it gets windy at the top.', 'Let me know if you are in and I will bring coffee.', 'Leo'], date: '2026-12-04T12:03:00Z', read: false, starred: false, folder: 'inbox', labels: ['Personal'] },
  { id: 'm5', from: 'Priya Raman', address: 'priya@fernhill.example', subject: 'Re: Onboarding checklist', preview: 'The new checklist looks great. I added two items about access requests and a short security video.', body: ['Ada,', 'The new checklist looks great. I added two items about access requests and a short security video that every new hire should watch in their first week.', 'Can we try it with the January cohort?', 'Priya'], date: '2026-12-03T15:48:00Z', read: true, starred: true, folder: 'inbox', labels: ['Work'] },
  { id: 'm6', from: 'Design Team', address: 'design@elfstream.example', subject: 'New icon set is in the library', preview: '120 new icons are published. The old set stays available until the end of the quarter.', body: ['Hi everyone,', '120 new icons are published in the shared library. The old set stays available until the end of the quarter, so there is no rush to migrate.', 'A migration guide is pinned in the design channel.'], date: '2026-12-03T09:30:00Z', read: true, starred: false, folder: 'inbox', labels: ['Work'] },
  { id: 'm7', from: 'Harbor Credit Union', address: 'alerts@harbor.example', subject: 'Statement available', preview: 'Your monthly statement for the account ending 0381 is available to view securely online.', body: ['Your monthly statement is available.', 'Sign in to view it securely. For your protection we never include account details in email.'], date: '2026-12-02T07:00:00Z', read: true, starred: false, folder: 'inbox', labels: ['Finance'] },
  { id: 'm8', from: 'Sana Ito', address: 'sana@example.com', subject: 'Photos from the lake', preview: 'Finally sorted the pictures. The sunrise ones are my favourites. Sharing the album now.', body: ['Hi!', 'Finally sorted the pictures. The sunrise ones are my favourites. I am sharing the album now, feel free to add your own.', 'Sana'], date: '2026-12-01T19:12:00Z', read: false, starred: false, folder: 'inbox', labels: ['Personal'] },
  { id: 'm9', from: 'Atlas Freight', address: 'ops@atlas.example', subject: 'Shipment 88-1204 delayed', preview: 'Customs is holding the container for an extra day. New delivery estimate is Wednesday.', body: ['Update on shipment 88-1204.', 'Customs is holding the container for an extra day. The new delivery estimate is Wednesday afternoon. We will confirm as soon as it clears.'], date: '2026-11-30T14:20:00Z', read: true, starred: false, folder: 'inbox', labels: ['Work', 'Travel'] },
  { id: 'm10', from: 'Ada Whitfield', address: 'ada@example.com', subject: 'Draft: roadmap summary', preview: 'Three themes for next quarter: reliability, reporting and onboarding. Details below.', body: ['Three themes for next quarter: reliability, reporting and onboarding.', 'Details to follow once the review is done.'], date: '2026-11-29T10:00:00Z', read: true, starred: false, folder: 'sent', labels: ['Work'] },
  { id: 'm11', from: 'Ada Whitfield', address: 'ada@example.com', subject: 'Re: Saturday hike?', preview: 'Count me in. I will bring the snacks and the good thermos.', body: ['Count me in. I will bring the snacks and the good thermos.'], date: '2026-11-28T18:30:00Z', read: true, starred: false, folder: 'sent', labels: ['Personal'] },
  { id: 'm12', from: 'Ada Whitfield', address: 'ada@example.com', subject: 'Conference talk outline', preview: 'Opening with a short story about our first outage, then three lessons.', body: ['Opening with a short story about our first outage, then three lessons.'], date: '2026-11-27T21:15:00Z', read: true, starred: false, folder: 'drafts', labels: [] },
  { id: 'm13', from: 'Hotel Aurora', address: 'stay@aurora.example', subject: 'Reservation confirmed', preview: 'Two nights from 14 January. Breakfast is included and check in is from 15:00.', body: ['Your reservation is confirmed.', 'Two nights from 14 January. Breakfast is included and check in is from 15:00.'], date: '2026-11-20T11:00:00Z', read: true, starred: false, folder: 'archive', labels: ['Travel'] },
  { id: 'm14', from: 'Newsletter Weekly', address: 'hello@weekly.example', subject: 'Ten reads for the weekend', preview: 'Longform picks on design systems, sleep and the history of the paperclip.', body: ['Ten reads for the weekend.', 'Longform picks on design systems, sleep and the history of the paperclip.'], date: '2026-11-18T08:00:00Z', read: true, starred: false, folder: 'trash', labels: [] },
]

export const folderMeta: Array<{ id: Folder, label: string }> = [
  { id: 'inbox', label: 'Inbox' },
  { id: 'starred', label: 'Starred' },
  { id: 'sent', label: 'Sent' },
  { id: 'drafts', label: 'Drafts' },
  { id: 'archive', label: 'Archive' },
  { id: 'trash', label: 'Trash' },
]

const day = new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric', timeZone: 'UTC' })
const full = new Intl.DateTimeFormat('en-US', { weekday: 'short', month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit', timeZone: 'UTC' })

export const formatShort = (iso: string) => day.format(new Date(iso))
export const formatFull = (iso: string) => full.format(new Date(iso))

export const emailPattern = /^\S[^\s@]*@\S+\.\S+$/
