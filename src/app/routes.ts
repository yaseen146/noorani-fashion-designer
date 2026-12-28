import { navigation, type Page } from '../data/navigation'
export const locales = ['en', 'hi', 'mr'] as const
export type Locale = (typeof locales)[number]
export function href(locale: Locale, page: Page) {
  return (
    (locale === 'en' ? '' : '/' + locale) + '/' + (page === 'home' ? '' : page)
  )
}
export function resolveRoute(path: string): { locale: Locale; page: Page } {
  const locale =
    locales.find(
      (l) => l !== 'en' && (path === '/' + l || path.startsWith('/' + l + '/')),
    ) ?? 'en'
  const page =
    navigation.find(
      (p) => href(locale, p).replace(/\/$/, '') === path.replace(/\/$/, ''),
    ) ?? 'missing'
  return { locale, page }
}
