export interface Track {
  id: string
  title: string
  artist: string
  album: string
  /** Duration in seconds. */
  duration: number
  gradient: string
  lyrics: string[]
}

export interface Playlist {
  id: string
  name: string
  description: string
  gradient: string
  trackIds: string[]
}

const lyrics = [
  'Lights are low and the night is long',
  'We are chasing the sound of a half-remembered song',
  'Hold on to the rhythm, hold on tight',
  'Every little echo finds its way to the light',
  'Turn it up, let the city hum along',
  'Nothing here is right and nothing here is wrong',
  'We are only passing through, so let it play',
  'Until the morning takes the night away',
]

const g = [
  'bg-linear-to-br from-primary/60 to-accent',
  'bg-linear-to-br from-info/50 to-primary/40',
  'bg-linear-to-br from-success/50 to-info/30',
  'bg-linear-to-br from-warning/50 to-primary/30',
  'bg-linear-to-br from-secondary to-primary/50',
  'bg-linear-to-br from-destructive/40 to-accent',
]

function t(id: string, title: string, artist: string, album: string, minutes: number, seconds: number, i: number): Track {
  return { id, title, artist, album, duration: minutes * 60 + seconds, gradient: g[i % g.length]!, lyrics }
}

export const tracks: Track[] = [
  t('t1', 'Midnight Circuit', 'Aurora Lane', 'Neon Hours', 3, 42, 0),
  t('t2', 'Paper Planets', 'Aurora Lane', 'Neon Hours', 4, 5, 0),
  t('t3', 'Slow Orbit', 'The Quiet Engines', 'Low Tide Signals', 3, 18, 1),
  t('t4', 'Harbour Lights', 'The Quiet Engines', 'Low Tide Signals', 4, 31, 1),
  t('t5', 'Velvet Static', 'Mira Okafor', 'Glasshouse', 2, 57, 2),
  t('t6', 'Afterglow Avenue', 'Mira Okafor', 'Glasshouse', 3, 49, 2),
  t('t7', 'Cedar & Smoke', 'Juniper Hollow', 'Fieldnotes', 5, 12, 3),
  t('t8', 'Kite Weather', 'Juniper Hollow', 'Fieldnotes', 3, 3, 3),
  t('t9', 'Tape Hiss Summer', 'Okay Tomorrow', 'Cassette Dreams', 2, 44, 4),
  t('t10', 'Borrowed Time', 'Okay Tomorrow', 'Cassette Dreams', 3, 36, 4),
  t('t11', 'Glass Garden', 'Nadir', 'Parallel Rooms', 6, 2, 5),
  t('t12', 'Static Bloom', 'Nadir', 'Parallel Rooms', 4, 48, 5),
]

export const playlists: Playlist[] = [
  { id: 'daily', name: 'Daily Mix', description: 'A fresh blend of what you play the most, updated every morning.', gradient: g[0]!, trackIds: ['t1', 't3', 't5', 't7', 't9', 't11', 't2', 't4'] },
  { id: 'focus', name: 'Deep Focus', description: 'Instrumental and low-key tracks for long work sessions.', gradient: g[1]!, trackIds: ['t3', 't4', 't7', 't8', 't11', 't12'] },
  { id: 'drive', name: 'Night Drive', description: 'Neon, synths and an empty road.', gradient: g[2]!, trackIds: ['t1', 't2', 't5', 't6', 't10'] },
  { id: 'liked', name: 'Liked Songs', description: 'Everything you have hearted.', gradient: g[3]!, trackIds: ['t6', 't8', 't9', 't12'] },
]

export function formatTime(total: number): string {
  const s = Math.max(0, Math.floor(total))
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`
}

export function totalLength(list: Track[]): string {
  const minutes = Math.round(list.reduce((sum, x) => sum + x.duration, 0) / 60)
  return `${minutes} min`
}
