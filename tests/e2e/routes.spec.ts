import { expect, test } from '@playwright/test'
import { navigation } from '../../src/data/navigation'
import { href, locales } from '../../src/app/routes'
import { resources } from '../../src/i18n/config'
for (const locale of locales) {
  test(
    locale + ' static content, hydration and navigation',
    async ({ page }) => {
      test.setTimeout(90000)
      const preview =
        (await (await page.request.get('/build-mode.txt')).text()) === 'preview'
      const errors: string[] = []
      page.on('pageerror', (e) => errors.push(e.message))
      page.on('console', (m) => {
        if (m.type() === 'error') errors.push(m.text())
      })
      for (const id of navigation) {
        const url = href(locale, id)
        const response = await page.goto(url)
        await page.waitForSelector('html[data-hydrated]')
        const html = await response!.text()
        expect(html).toContain('data-route="' + locale + '/' + id + '"')
        expect(html).toContain(resources[locale][id].description)
        expect(html).toContain('<title>' + resources[locale][id].title)
        await expect(page.locator('html')).toHaveAttribute('lang', locale)
        await expect(page.getByRole('heading', { level: 1 })).toHaveText(
          id === 'home'
            ? resources[locale].common.line1 +
                ' ' +
                resources[locale].common.line2
            : resources[locale][id].title,
        )
        if (!preview)
          await expect(page.locator('[data-placeholder]')).toHaveCount(0)
      }
      await page.reload()
      await expect
        .poll(() =>
          page.evaluate(() => localStorage.getItem('noorani.language')),
        )
        .toBe(locale)
      await page
        .locator('header > nav')
        .getByRole('link', {
          name: resources[locale].common.gallery,
          exact: true,
        })
        .click()
      await expect(page.getByRole('heading', { level: 1 })).toHaveText(
        resources[locale].gallery.title,
      )
      await page.goBack()
      await expect(page.getByRole('heading', { level: 1 })).toHaveText(
        resources[locale].privacy.title,
      )
      expect(errors).toEqual([])
      expect((await page.goto(href(locale, 'missing')))?.status()).toBe(404)
      await expect(page.getByRole('heading', { level: 1 })).toHaveText(
        resources[locale].missing.title,
      )
    },
  )
}
