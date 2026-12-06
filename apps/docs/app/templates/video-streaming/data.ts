export type Category = 'All' | 'Robotics' | 'Design' | 'Music' | 'Science' | 'Cooking' | 'Travel'

export interface Video {
  id: string
  title: string
  channel: string
  subscribers: string
  views: number
  published: string
  /** Duration in seconds. */
  duration: number
  category: Exclude<Category, 'All'>
  /** Complete Tailwind gradient classes for the poster. */
  gradient: string
  description: string
  tags: string[]
  captions: string[]
  likes: number
}

export interface Comment {
  id: number
  author: string
  ago: string
  text: string
  likes: number
  liked: boolean
  replies: { id: number, author: string, ago: string, text: string }[]
}

export interface NavItem {
  key: 'home' | 'trending' | 'subscriptions'
  label: string
}

export const categories: Category[] = ['All', 'Robotics', 'Design', 'Music', 'Science', 'Cooking', 'Travel']

export const navItems: NavItem[] = [
  { key: 'home', label: 'Home' },
  { key: 'trending', label: 'Trending' },
  { key: 'subscriptions', label: 'Subscriptions' },
]

const gradients = [
  'bg-linear-to-br from-primary/50 to-accent',
  'bg-linear-to-br from-info/40 to-primary/40',
  'bg-linear-to-br from-success/40 to-info/30',
  'bg-linear-to-br from-warning/40 to-primary/30',
  'bg-linear-to-br from-secondary to-primary/40',
  'bg-linear-to-br from-destructive/30 to-accent',
]

const base = 'In this episode we walk through the whole process from the first sketch to the finished result, share what went wrong along the way and explain the decisions behind every step. Grab a drink, it is a long one.'

function make(id: string, title: string, channel: string, subscribers: string, views: number, published: string, minutes: number, seconds: number, category: Video['category'], i: number, likes: number): Video {
  return {
    id,
    title,
    channel,
    subscribers,
    views,
    published,
    duration: minutes * 60 + seconds,
    category,
    gradient: gradients[i % gradients.length]!,
    description: base,
    tags: [category.toLowerCase(), 'tutorial', 'behind the scenes'],
    captions: ['So the first thing we need is a plan.', 'Let us look at how this fits together.', '[ light background music ]', 'Notice how the edges line up here.', 'That is much better than last time.'],
    likes,
  }
}

export const videos: Video[] = [
  make('v1', 'Building a swerve drive from scratch in 48 hours', 'Gearhead Lab', '412K', 1284000, '3 days ago', 18, 42, 'Robotics', 0, 48200),
  make('v2', 'Why every interface needs a calm colour palette', 'Pixel Pantry', '188K', 356000, '1 week ago', 12, 5, 'Design', 1, 15300),
  make('v3', 'Lo-fi beats for long debugging sessions', 'Night Shift Radio', '1.2M', 4920000, '2 weeks ago', 62, 0, 'Music', 2, 201000),
  make('v4', 'How a gyroscope really works, explained with marbles', 'Curious Minds', '730K', 2310000, '5 days ago', 9, 27, 'Science', 3, 97000),
  make('v5', 'Sourdough in a small kitchen: a no-fuss guide', 'Flour & Fire', '95K', 142000, '2 days ago', 14, 8, 'Cooking', 4, 8100),
  make('v6', 'Seven days on the Turquoise Coast by train and ferry', 'Slow Roads', '264K', 897000, '4 weeks ago', 24, 51, 'Travel', 5, 31400),
  make('v7', 'Designing a bumper that survives a hundred matches', 'Gearhead Lab', '412K', 603000, '1 month ago', 16, 33, 'Robotics', 2, 22900),
  make('v8', 'Type pairing without the guesswork', 'Pixel Pantry', '188K', 214000, '3 weeks ago', 8, 46, 'Design', 3, 9800),
  make('v9', 'Piano improvisation over a single chord', 'Evening Keys', '58K', 77000, 'yesterday', 6, 12, 'Music', 0, 5200),
  make('v10', 'The surprising physics of a good espresso', 'Curious Minds', '730K', 1520000, '6 days ago', 11, 58, 'Science', 1, 61000),
  make('v11', 'Handmade pasta, three shapes, one dough', 'Flour & Fire', '95K', 289000, '2 weeks ago', 19, 4, 'Cooking', 5, 17400),
  make('v12', 'Night markets of Istanbul after the rain', 'Slow Roads', '264K', 1048000, '5 weeks ago', 21, 17, 'Travel', 4, 44700),
]

export const initialComments: Comment[] = [
  { id: 1, author: 'Selin Aksoy', ago: '2 days ago', text: 'The part at the halfway mark finally made this click for me. Thank you for slowing down there.', likes: 214, liked: false, replies: [{ id: 101, author: 'Emre Kaplan', ago: '2 days ago', text: 'Same here, I rewatched that bit three times.' }] },
  { id: 2, author: 'Baran Yılmaz', ago: '1 day ago', text: 'Would love a follow-up that covers the failure cases in more detail.', likes: 87, liked: false, replies: [] },
  { id: 3, author: 'Deniz Korkmaz', ago: '5 hours ago', text: 'Great pacing and the editing is really clean. Subscribed!', likes: 41, liked: false, replies: [] },
  { id: 4, author: 'Ayça Demirci', ago: '3 hours ago', text: 'Anyone know what the song at 04:10 is?', likes: 12, liked: false, replies: [] },
]

export function formatTime(total: number): string {
  const s = Math.max(0, Math.floor(total))
  const h = Math.floor(s / 3600)
  const m = Math.floor((s % 3600) / 60)
  const sec = String(s % 60).padStart(2, '0')
  return h > 0 ? `${h}:${String(m).padStart(2, '0')}:${sec}` : `${m}:${sec}`
}

export function formatCount(n: number): string {
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1).replace(/\.0$/, '')}M`
  if (n >= 1_000) return `${(n / 1_000).toFixed(1).replace(/\.0$/, '')}K`
  return String(n)
}
