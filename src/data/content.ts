import type { Category } from './services'
export const pricing: Record<Category, number | null> = {
  BL: null,
  ET: null,
  WE: null,
  OC: null,
  KD: null,
  SP: null,
}
type PendingCollection<T> = { status: 'pending' | 'approved'; entries: T[] }
export type Review = {
  text: string
  attribution: string
  language?: string
  translations?: Partial<Record<import('../app/routes').Locale, string>>
}
export const reviews: PendingCollection<Review> = {
  status: 'pending',
  entries: [],
}
export const faq: PendingCollection<{
  id: string
  category: string
  translationKey: string
}> = { status: 'pending', entries: [] }
