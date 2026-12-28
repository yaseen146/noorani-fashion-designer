export const business = {
  name: 'Noorani Fashion Designer',
  owner: 'Haider ali shakh',
  ownerSpellingVerified: false,
  experienceYearsMinimum: 15,
  address:
    '57, Near Hotel Al Quresh, Bopodi Gaonthan, Bopodi, Pune, Maharashtra – 411003',
  phone: '+919579149551',
  hours: {
    zone: 'Asia/Kolkata',
    closedDay: 'Friday',
    opens: '10:00',
    closes: '18:30',
  },
} as const
export const social = {
  instagram: null,
  mapCandidate: 'https://maps.app.goo.gl/rG6SabcZFqPWjeGF7',
  verifiedDirections: null,
  embed: null,
  viewReviews: null,
  writeReview: null,
} as const
export const site = { origin: null, analytics: null } as const

export const approvals = {
  privacy: false,
  translations: false,
  journey: false,
  indexing: false,
} as const
