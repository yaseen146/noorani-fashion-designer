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
export const reviews: PendingCollection<{ text: string; attribution: string }> =
  { status: 'pending', entries: [] }
export const faq: PendingCollection<{
  id: string
  category: string
  translationKey: string
}> = { status: 'pending', entries: [] }
