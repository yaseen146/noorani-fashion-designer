import { expect, it } from 'vitest'
import { href, locales, resolveRoute } from '../../src/app/routes'
import { navigation } from '../../src/data/navigation'
import { translations } from '../../src/i18n/config'
import { assets } from '../../src/config/assets'
import { hasModelView } from '../../src/utils/media'
import { services } from '../../src/data/services'
it('round trips every content URL and initializes independent languages', async () => {
  for (const locale of locales) {
    const instance = await translations(locale)
    expect(instance.language).toBe(locale)
    for (const page of navigation) {
      expect(resolveRoute(href(locale, page))).toEqual({ locale, page })
      expect(instance.exists(page + ':title')).toBe(true)
    }
    expect(resolveRoute(href(locale, 'missing')).page).toBe('missing')
  }
})
it('keeps pending photography separate from services', () => {
  expect(Object.values(services).flat()).toHaveLength(30)
  expect(Object.keys(assets)).toHaveLength(44)
  expect(hasModelView({ ...assets['BL-02'], modelPairApproved: true })).toBe(
    false,
  )
})
