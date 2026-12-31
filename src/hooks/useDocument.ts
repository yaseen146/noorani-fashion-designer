import { useLocation } from 'react-router-dom'
import { metadata } from '@/app/seo'
import type { Page } from '@/data/navigation'
import { useEffect, useState } from 'react'
import type { Locale } from '@/app/routes'
let initialVisit = true
export function useDocument(
  locale: Locale,
  page: Page,
  title: string,
  description: string,
) {
  const location = useLocation()
  const entry =
    location.key === 'default' &&
    !location.hash &&
    page === 'home' &&
    locale === 'en'
  const [suggested, setSuggested] = useState<'hi' | 'mr'>()
  useEffect(() => {
    if (!entry) {
      initialVisit = false
      return
    }
    if (!initialVisit) return
    let saved: string | null
    try {
      saved = localStorage.getItem('noorani.language')
    } catch {
      return
    }
    if (saved === 'hi' || saved === 'mr') {
      const lang = saved
      const frame = requestAnimationFrame(() => setSuggested(lang))
      return () => cancelAnimationFrame(frame)
    }
  }, [entry])
  useEffect(() => {
    document.documentElement.lang = locale

    document.title = title
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute('content', description)
    const { tags, schema } = metadata(locale, page, title, description)
    document.head.querySelectorAll('[data-seo]').forEach((el) => el.remove())
    for (const { tag, attrs } of tags) {
      const el = document.createElement(tag)
      el.dataset.seo = ''
      for (const [key, value] of Object.entries(attrs))
        el.setAttribute(key, value)
      document.head.append(el)
    }
    if (schema) {
      const script = document.createElement('script')
      script.type = 'application/ld+json'
      script.dataset.seo = ''
      script.textContent = schema
      document.head.append(script)
    }
    try {
      if (
        entry &&
        ['hi', 'mr'].includes(localStorage.getItem('noorani.language') ?? '')
      )
        return
      localStorage.setItem('noorani.language', locale)
    } catch {
      /* Storage may be disabled. */
    }
  }, [entry, locale, page, title, description])
  return entry ? suggested : undefined
}
