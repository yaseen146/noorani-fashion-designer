export const navigation = [
  'home',
  'services',
  'gallery',
  'pricing',
  'about',
  'contact',
  'faq',
  'privacy',
] as const
export type Page = (typeof navigation)[number] | 'missing'
