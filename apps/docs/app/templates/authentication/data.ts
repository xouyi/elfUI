export type AuthView = 'signin' | 'signup' | 'forgot' | 'twofactor'

export const emailPattern = /^\S[^\s@]*@\S+\.\S+$/

/** Stands in for a network call so the loading state is visible. */
export function fakeRequest(ms = 900): Promise<void> {
  return new Promise(resolve => setTimeout(resolve, ms))
}

export const highlights = [
  'Single sign-on and passkeys for every teammate',
  'Audit trail for each sign-in, kept for 12 months',
  'Role-based access that follows your org chart',
]

export const quote = {
  text: 'Elfstream replaced three tools for us. Onboarding a new teammate went from an afternoon to five minutes.',
  name: 'Priya Raman',
  role: 'Head of Operations, Fernhill Logistics',
}
