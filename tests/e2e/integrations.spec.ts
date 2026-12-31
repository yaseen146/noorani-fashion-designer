import { test, expect } from '@playwright/test'
import { href, locales } from '../../src/app/routes'
import { resources } from '../../src/i18n/config'
import { social, previewLocation } from '../../src/config/business'
for (const locale of locales)
  test(locale + ' preview and safe contact destinations', async ({ page }) => {
    test.setTimeout(60000)
    const preview =
      (await (await page.request.get('/build-mode.txt')).text()) === 'preview'
    const copy = resources[locale].common
    const wa = 'https://wa.me/919579149551'
    const call = 'tel:+919579149551'
    await page.route('https://www.google.com/maps/embed**', (r) => r.abort())
    await page.route('https://wa.me/**', (r) => r.abort())
    for (const id of [
      'home',
      'contact',
      'services',
      'pricing',
      'gallery',
    ] as const) {
      await page.goto(href(locale, id))
      await page.waitForSelector('html[data-hydrated]')
      await expect(page.locator('.previewNote')).toHaveCount(preview ? 1 : 0)
      if (preview)
        await expect(page.locator('.previewNote')).toHaveText(copy.previewNote)
      await expect(page.locator('.floating')).toHaveAttribute('href', wa)
      await expect(page.locator('.mast a[href*="wa.me"]')).toHaveAttribute(
        'href',
        wa + '?text=' + encodeURIComponent(copy.request),
      )
      await expect(page.locator('.contactbar a').first()).toHaveAttribute(
        'href',
        call,
      )
      await expect(page.locator('.contactbar a').nth(1)).toHaveAttribute(
        'href',
        wa,
      )
      if (id === 'home' || id === 'contact') {
        await expect(
          page.locator('main a[href^="tel:"]').first(),
        ).toHaveAttribute('href', call)
        await expect(
          page.locator('main a[href*="/maps/place/"]'),
        ).toHaveAttribute('href', social.viewReviews)
        await expect(page.locator('a[href*="/maps/dir/"]')).toHaveCount(
          preview ? 2 : 0,
        )
        await expect(page.locator('iframe')).toHaveCount(0)
        if (preview) {
          await expect(page.locator('.contactbar a').last()).toHaveAttribute(
            'href',
            previewLocation.directions,
          )
          await page.getByRole('button', { name: copy.loadMap }).click()
          const map = page.locator('iframe')
          await expect(map).toHaveAttribute('src', previewLocation.embed)
          await expect(map).toHaveAttribute('title', copy.mapTitle)
          await expect(map).toHaveAttribute('loading', 'lazy')
          await expect(page.locator('.mapPanel a')).toHaveAttribute(
            'href',
            social.mapCandidate,
          )
          // Cross-origin iframe errors may be silent. Verify both paths.
          await map.dispatchEvent('error')
          await expect(page.getByText(copy.mapError)).toBeVisible()
          await expect(page.locator('.mapPanel a')).toBeVisible()
        }
      }
      if (id === 'contact') {
        await page.evaluate(() => {
          window.open = (url) => {
            document.body.dataset.sent = String(url)
            return null
          }
        })
        await page.fill('[name=name]', 'A & B')
        await page.selectOption('[name=service]', 'BL1')
        await page.fill('[name=needs]', '+ # माप')
        expect(await page.getAttribute('body', 'data-sent')).toBeNull()
        await page.locator('form button').click()
        const link = new URL((await page.getAttribute('body', 'data-sent'))!)
        expect(link.origin + link.pathname).toBe(wa)
        expect(link.searchParams.size).toBe(1)
        for (const s of [copy.request, copy.BL1, 'A & B', '+ # माप'])
          expect(link.searchParams.get('text')).toContain(s)
      }
      if (id === 'services' || id === 'pricing') {
        const links = page.locator(
          id === 'services' ? '.service li a' : '.prices details a',
        )
        await expect(links).toHaveCount(30)
        const link = new URL((await links.first().getAttribute('href'))!)
        expect(link.origin + link.pathname).toBe(wa)
        expect(link.searchParams.get('text')).toContain(copy.BL0)
      }
      if (preview && id === 'gallery') {
        const link = new URL(
          (await page.locator('.masonry a').first().getAttribute('href'))!,
        )
        expect(link.origin + link.pathname).toBe(wa)
        expect(link.searchParams.get('text')).toContain(
          resources[locale].outfits['BL-01'] + ' BL-01',
        )
        await expect(
          page.locator('.masonry [data-placeholder="SP-01"]'),
        ).toHaveCSS('aspect-ratio', '4 / 3')
      }
    }
  })
test('language hint ends when leaving the initial URL', async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem('noorani.language', 'hi'))
  await page.goto('/')
  await expect(page.locator('main a[lang=hi]')).toBeVisible()
  await page.locator('.mast select').selectOption('mr')
  await expect(page.locator('html')).toHaveAttribute('lang', 'mr')
  await expect(page.locator('main a[lang=hi]')).toHaveCount(0)
  await page.goBack()
  await expect(page.locator('html')).toHaveAttribute('lang', 'en')
  await expect(page.locator('main a[lang=mr]')).toHaveCount(0)
})
