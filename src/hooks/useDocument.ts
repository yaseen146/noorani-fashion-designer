import { useEffect } from 'react'
import type { Locale } from '@/app/routes'
export function useDocument(
  locale: Locale,
  title: string,
  description: string,
) {
  useEffect(() => {
    document.documentElement.lang = locale
    document.title = title
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute('content', description)
    try {
      localStorage.setItem('noorani.language', locale)
    } catch {
      /* Storage may be disabled. */
    }
  }, [locale, title, description])
}
