export interface Person {
  id: string
  name: string
  handle: string
  bio: string
}

export interface PollOption {
  id: string
  label: string
  votes: number
}

export interface FeedComment {
  id: number
  author: string
  text: string
  ago: string
}

export interface Post {
  id: number
  author: string
  ago: string
  text: string
  /** Complete Tailwind gradient classes for an illustration. */
  art?: string
  poll?: { question: string, options: PollOption[] }
  likes: number
  liked: boolean
  shares: number
  comments: FeedComment[]
}

export interface Notice {
  id: number
  kind: 'like' | 'follow' | 'comment' | 'mention'
  who: string
  text: string
  ago: string
  unread: boolean
}

export const people: Person[] = [
  { id: 'you', name: 'You', handle: '@you', bio: 'Maker of small useful things. Coffee, keyboards and long walks.' },
  { id: 'lale', name: 'Lale Önder', handle: '@lale', bio: 'Illustrator' },
  { id: 'baris', name: 'Barış Kocabaş', handle: '@baris', bio: 'Developer advocate' },
  { id: 'nehir', name: 'Nehir Akın', handle: '@nehir', bio: 'Photographer' },
  { id: 'tolga', name: 'Tolga Er', handle: '@tolga', bio: 'Hardware tinkerer' },
  { id: 'selma', name: 'Selma Bulut', handle: '@selma', bio: 'Baker and writer' },
  { id: 'ozan', name: 'Ozan Güneş', handle: '@ozan', bio: 'Climber' },
  { id: 'irem', name: 'İrem Polat', handle: '@irem', bio: 'Data nerd' },
]

export const trending = [
  { tag: 'DesignSystems', posts: '12.4K' },
  { tag: 'WeekendBuild', posts: '8,912' },
  { tag: 'KeyboardTok', posts: '6,203' },
  { tag: 'SlowMornings', posts: '4,780' },
  { tag: 'OpenSourceFriday', posts: '3,115' },
]

export const suggestions = ['ozan', 'irem', 'selma']

export function personOf(id: string): Person {
  return people.find(p => p.id === id) ?? people[0]!
}

export const initialPosts: Post[] = [
  {
    id: 1,
    author: 'lale',
    ago: '12m',
    text: 'Finished the cover for the spring zine. Three colours, no gradients on the printed version (but I could not resist here).',
    art: 'bg-linear-to-br from-primary/60 to-accent',
    likes: 128,
    liked: false,
    shares: 14,
    comments: [
      { id: 1, author: 'nehir', text: 'Those colours are gorgeous together.', ago: '8m' },
      { id: 2, author: 'baris', text: 'Where can I get a copy?', ago: '5m' },
    ],
  },
  {
    id: 2,
    author: 'baris',
    ago: '1h',
    text: 'Quick poll for the weekend: which keyboard layout do you actually use for coding?',
    poll: {
      question: 'Which layout?',
      options: [
        { id: 'a', label: 'Full size', votes: 142 },
        { id: 'b', label: 'Tenkeyless', votes: 391 },
        { id: 'c', label: '60 percent', votes: 268 },
        { id: 'd', label: 'Split', votes: 97 },
      ],
    },
    likes: 54,
    liked: true,
    shares: 3,
    comments: [{ id: 3, author: 'tolga', text: 'Split all the way, my wrists thank me.', ago: '40m' }],
  },
  {
    id: 3,
    author: 'nehir',
    ago: '3h',
    text: 'Foggy ferry crossing this morning. Sometimes the best light is the one you did not plan for.',
    art: 'bg-linear-to-br from-info/40 to-secondary',
    likes: 342,
    liked: false,
    shares: 41,
    comments: [],
  },
  {
    id: 4,
    author: 'tolga',
    ago: '5h',
    text: 'Soldered my first hot-swap board today. Only one cold joint, so I am calling it a win.',
    likes: 87,
    liked: false,
    shares: 5,
    comments: [{ id: 4, author: 'lale', text: 'Congrats! Share photos when it is done.', ago: '4h' }],
  },
]

export const morePosts: Post[] = [
  { id: 11, author: 'selma', ago: '7h', text: 'Cardamom buns are officially my favourite thing to bake in autumn. Recipe thread coming later today.', art: 'bg-linear-to-br from-warning/50 to-primary/30', likes: 211, liked: false, shares: 19, comments: [] },
  { id: 12, author: 'irem', ago: '9h', text: 'Reminder that a chart without a baseline is just decoration.', likes: 176, liked: false, shares: 33, comments: [{ id: 5, author: 'baris', text: 'Printing this and hanging it above my desk.', ago: '8h' }] },
  { id: 13, author: 'ozan', ago: '11h', text: 'Sent my first 6b today after three weeks of trying. Patience is a muscle too.', art: 'bg-linear-to-br from-success/40 to-info/30', likes: 305, liked: false, shares: 12, comments: [] },
  { id: 14, author: 'lale', ago: '14h', text: 'Which sketch should become the poster?', poll: { question: 'Poster', options: [{ id: 'a', label: 'The fox', votes: 83 }, { id: 'b', label: 'The lighthouse', votes: 121 }, { id: 'c', label: 'The crowd', votes: 44 }] }, likes: 61, liked: false, shares: 2, comments: [] },
  { id: 15, author: 'nehir', ago: '1d', text: 'Film is not dead, it is just waiting for its lab to open on Monday.', likes: 98, liked: false, shares: 6, comments: [] },
  { id: 16, author: 'tolga', ago: '1d', text: 'Spent an hour hunting a bug that was a missing comma. Classic.', likes: 154, liked: false, shares: 8, comments: [] },
]

export const initialNotices: Notice[] = [
  { id: 1, kind: 'like', who: 'lale', text: 'liked your post about weekend builds', ago: '5m', unread: true },
  { id: 2, kind: 'follow', who: 'ozan', text: 'started following you', ago: '28m', unread: true },
  { id: 3, kind: 'comment', who: 'baris', text: 'commented: "This is exactly the setup I wanted."', ago: '1h', unread: true },
  { id: 4, kind: 'mention', who: 'nehir', text: 'mentioned you in a post', ago: '3h', unread: false },
  { id: 5, kind: 'like', who: 'irem', text: 'and 12 others liked your photo', ago: '6h', unread: false },
]
