import { it, expect } from 'vitest'
import { metadata, sitemap, approvedOrigin } from '../../src/app/seo'
it('requires an approved bare HTTPS origin and omits error URLs', () => {
  for (const bad of [
    null,
    'http://example.org',
    'https://example.org/x',
    'https://user@example.org',
    'bad',
  ])
    expect(approvedOrigin(bad)).toBeNull()
  const origin = 'https://example.org'
  expect(sitemap(null)).toBeNull()
  expect(sitemap(origin)?.match(/<loc>/g)).toHaveLength(24)
  const links = (page: 'missing' | 'services', host: string | null) =>
    metadata('mr', page, 'title', 'description', host)
      .tags.filter((t) => t.tag === 'link')
      .map((t) => t.attrs)
  expect(links('missing', origin)).toEqual([])
  expect(links('services', null)).toEqual([])
  const list = links('services', origin)
  expect(list[0].href).toBe(origin + '/mr/services')
  expect(list.slice(1).map((l) => l.hreflang)).toEqual([
    'en-IN',
    'hi-IN',
    'mr-IN',
    'x-default',
  ])
  expect(list[4].href).toBe(origin + '/services')
})
