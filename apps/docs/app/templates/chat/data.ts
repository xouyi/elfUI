export type Presence = 'online' | 'away' | 'offline'

export interface Member {
  id: string
  name: string
  role: string
  presence: Presence
}

export interface Reaction {
  emoji: string
  count: number
  mine: boolean
}

export interface Message {
  id: number
  author: string
  day: string
  time: string
  text: string
  reactions: Reaction[]
  replyTo?: number
  attachment?: { name: string, size: string }
}

export interface Conversation {
  id: string
  kind: 'channel' | 'dm'
  name: string
  topic: string
  unread: number
  /** Member id for a direct message. */
  member?: string
}

export const me = 'you'

export const members: Member[] = [
  { id: 'you', name: 'You', role: 'Admin', presence: 'online' },
  { id: 'elif', name: 'Elif Yurt', role: 'Design lead', presence: 'online' },
  { id: 'kerem', name: 'Kerem Aydın', role: 'Engineer', presence: 'away' },
  { id: 'defne', name: 'Defne Çelik', role: 'Product manager', presence: 'online' },
  { id: 'arda', name: 'Arda Tan', role: 'Engineer', presence: 'offline' },
  { id: 'ceren', name: 'Ceren Işık', role: 'Support', presence: 'offline' },
]

export const initialConversations: Conversation[] = [
  { id: 'general', kind: 'channel', name: 'general', topic: 'Company-wide announcements and good vibes', unread: 0 },
  { id: 'design', kind: 'channel', name: 'design', topic: 'Critiques, mockups and tokens', unread: 3 },
  { id: 'releases', kind: 'channel', name: 'releases', topic: 'What ships this week', unread: 1 },
  { id: 'random', kind: 'channel', name: 'random', topic: 'Everything else', unread: 0 },
  { id: 'dm-elif', kind: 'dm', name: 'Elif Yurt', topic: 'Direct message', unread: 2, member: 'elif' },
  { id: 'dm-kerem', kind: 'dm', name: 'Kerem Aydın', topic: 'Direct message', unread: 0, member: 'kerem' },
  { id: 'dm-defne', kind: 'dm', name: 'Defne Çelik', topic: 'Direct message', unread: 0, member: 'defne' },
]

let id = 0
function m(author: string, day: string, time: string, text: string, extra: Partial<Message> = {}): Message {
  return { id: ++id, author, day, time, text, reactions: [], ...extra }
}

export const initialMessages: Record<string, Message[]> = {
  general: [
    m('defne', 'Yesterday', '09:12', 'Morning everyone! The quarterly planning doc is open for comments until Friday.'),
    m('kerem', 'Yesterday', '09:40', 'Added my notes on the API changes. Short version: nothing breaking.', { reactions: [{ emoji: '👍', count: 4, mine: false }, { emoji: '🎉', count: 1, mine: false }] }),
    m('elif', 'Yesterday', '14:05', 'Reminder that the design review moves to 15:00 tomorrow.'),
    m('you', 'Today', '08:55', 'Thanks all. I will bring coffee for the review.', { reactions: [{ emoji: '☕', count: 3, mine: true }] }),
    m('arda', 'Today', '10:20', 'Is anyone else seeing slow builds on the shared runner?'),
    m('kerem', 'Today', '10:24', 'Yes, I am rebooting it now. Give it five minutes.', { replyTo: 5 }),
    m('defne', 'Today', '11:02', 'Here is the checklist for next week.', { attachment: { name: 'launch-checklist.pdf', size: '184 KB' } }),
  ],
  design: [
    m('elif', 'Today', '09:30', 'New spacing scale is up in the shared library. Please review before we roll it out.'),
    m('elif', 'Today', '09:31', 'I also simplified the card header, fewer variants to maintain.'),
    m('you', 'Today', '09:48', 'Looks great. Can we keep a compact option for dense tables?', { reactions: [{ emoji: '💯', count: 2, mine: false }] }),
    m('elif', 'Today', '09:52', 'Yes, adding a size prop right now.'),
  ],
  releases: [
    m('kerem', 'Yesterday', '17:30', 'Release candidate is tagged. Smoke tests are green.', { reactions: [{ emoji: '🚀', count: 5, mine: true }] }),
    m('defne', 'Today', '08:15', 'Release notes draft is ready for a read-through.'),
  ],
  random: [
    m('ceren', 'Today', '12:10', 'Who is up for a lunch walk? The weather is lovely.', { reactions: [{ emoji: '🌤️', count: 2, mine: false }] }),
  ],
  'dm-elif': [
    m('elif', 'Today', '10:05', 'Do you have a minute to look at the onboarding flow?'),
    m('elif', 'Today', '10:06', 'I think step three is confusing.'),
  ],
  'dm-kerem': [
    m('you', 'Yesterday', '16:45', 'Thanks for covering the on-call shift!'),
    m('kerem', 'Yesterday', '16:50', 'Any time.', { reactions: [{ emoji: '🙌', count: 1, mine: true }] }),
  ],
  'dm-defne': [
    m('defne', 'Today', '09:00', 'Quick sync after standup?'),
  ],
}

export const emojis = ['👍', '❤️', '😂', '🎉', '🙌', '🔥', '👀', '✅', '🚀', '☕', '💯', '🤔']

export const replies = [
  'Sounds good to me.',
  'Got it, thanks for the heads up!',
  'Let me check and get back to you in a few minutes.',
  'Great idea, let us do that.',
]

export function memberOf(idValue: string): Member {
  return members.find(x => x.id === idValue) ?? members[0]!
}
