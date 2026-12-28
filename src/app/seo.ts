import { href, locales, type Locale } from './routes'
import { navigation, type Page } from '../data/navigation'
import { site, business } from '../config/business'

export function approvedOrigin(value: string | null = site.origin) {
  if (!value || !URL.canParse(value)) return null
  const url = new URL(value)
  return url.protocol === 'https:' &&
    url.origin === value &&
    url.hostname.includes('.')
    ? value
    : null
}

export function metadata(
  locale: Locale,
  page: Page,
  title: string,
  description: string,
  origin = approvedOrigin(),
) {
  const tags: { tag: 'link' | 'meta'; attrs: Record<string, string> }[] = []
  function meta(key: string, content: string) {
    tags.push({
      tag: 'meta',
      attrs: { [key.startsWith('og:') ? 'property' : 'name']: key, content },
    })
  }
  meta('og:site_name', business.name)
  meta('og:type', 'website')
  meta('og:locale', locale + '_IN')
  meta('og:title', title)
  meta('og:description', description)
  meta('twitter:card', 'summary')
  meta('twitter:title', title)
  meta('twitter:description', description)
  if (approvedOrigin(origin) && page !== 'missing') {
    const url = origin + href(locale, page)
    meta('og:url', url)
    tags.push({ tag: 'link', attrs: { rel: 'canonical', href: url } })
    for (const lang of [...locales, 'x-default'] as const) {
      tags.push({
        tag: 'link',
        attrs: {
          rel: 'alternate',
          hreflang: lang === 'x-default' ? lang : lang + '-IN',
          href: origin + href(lang === 'x-default' ? 'en' : lang, page),
        },
      })
    }
  }
  const schema =
    page === 'home'
      ? JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'LocalBusiness',
          name: business.name,
          address: business.address,
          telephone: business.phone,
          ...(approvedOrigin(origin) ? { url: origin + '/' } : {}),
        }).replaceAll('<', '\\u003c')
      : null
  return { tags, schema }
}
export function sitemap(origin = approvedOrigin()) {
  if (!approvedOrigin(origin)) return null
  return (
    '<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' +
    locales
      .flatMap((lang) =>
        navigation.map(
          (page) => '<url><loc>' + origin + href(lang, page) + '</loc></url>',
        ),
      )
      .join('') +
    '</urlset>'
  )
}
