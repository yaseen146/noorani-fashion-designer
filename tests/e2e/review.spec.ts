import { test, expect } from '@playwright/test'
import { locales, href } from '../../src/app/routes'
import { navigation } from '../../src/data/navigation'
import { resources } from '../../src/i18n/config'
for (const lang of locales)
  test(lang + ' reflow and static metadata', async ({ page }) => {
    test.setTimeout(120000)
    await page.emulateMedia({ reducedMotion: 'reduce' })
    for (const id of [...navigation, 'missing'] as const) {
      const response = await page.goto(href(lang, id))
      await page.waitForSelector('html[data-hydrated]')
      const html = await response!.text()
      expect(html).toContain('property="og:title"')
      expect(html).toContain('name="twitter:card"')
      expect(html).toContain('<nav')
      expect(html).toContain('<h1')
      await expect(
        page.locator('meta[property="og:description"]'),
      ).toHaveAttribute('content', resources[lang][id].description)
      await expect(page.locator('link[rel=canonical]')).toHaveCount(0)
      await expect(
        page.locator('script[type="application/ld+json"]'),
      ).toHaveCount(id === 'home' ? 1 : 0)
      for (const width of [320, 360, 390, 768, 1024, 1440, 1920]) {
        await page.setViewportSize({ width, height: 844 })
        const extra = await page.evaluate(async () => {
          await document.fonts.ready
          return document.documentElement.scrollWidth - innerWidth
        })
        expect.soft(extra, id + ' ' + width).toBeLessThanOrEqual(0)
      }
    }
  })
test('invisible hero skips WebGL and scroll modules', async ({ page }) => {
  await page.addInitScript(() => {
    Object.defineProperty(navigator, 'hardwareConcurrency', { value: 8 })
    Object.defineProperty(window, 'WebGL2RenderingContext', { value: class {} })
    const original = HTMLCanvasElement.prototype.getContext
    Object.defineProperty(HTMLCanvasElement.prototype, 'getContext', {
      value: function (type: string, ...args: unknown[]) {
        if (type === 'webgl2') {
          document.body.dataset.probe = 'true'
          return { getExtension: () => null }
        }
        return Reflect.apply(original, this, [type, ...args])
      },
    })
  })
  await page.goto('/')
  await page.waitForSelector('html[data-hydrated]')
  await page.addStyleTag({ content: '.heroFrame{display:none!important}' })
  await page.waitForFunction(() => sessionStorage.getItem('nf-intro'))
  await page.waitForTimeout(950)
  expect(await page.locator('body').getAttribute('data-probe')).toBeNull()
  expect(
    await page.evaluate(() =>
      performance
        .getEntriesByType('resource')
        .some((r) => /Fabric-|Timeline-/.test(r.name)),
    ),
  ).toBe(false)
})
test('saved preference is optional and never overrides explicit addresses', async ({
  page,
}) => {
  await page.goto('/mr/contact')
  await page.waitForSelector('html[data-hydrated]')
  await page.waitForFunction(
    () => localStorage.getItem('noorani.language') === 'mr',
  )
  await page.goto('/')
  await page.waitForSelector('html[data-hydrated]')
  await expect(page.locator('main a[lang=mr]')).toBeVisible()
  await expect(page.locator('html')).toHaveAttribute('lang', 'en')
  await page.locator('main a[lang=mr]').click()
  await expect(page.locator('html')).toHaveAttribute('lang', 'mr')
  await page.goto('/hi/services#SP')
  await page.waitForSelector('html[data-hydrated]')
  await expect(page.locator('#SP')).toBeInViewport()
  await expect(page.locator('.service li a').first()).toHaveAttribute(
    'href',
    /wa.me/,
  )
  await expect(page.locator('html')).toHaveAttribute('lang', 'hi')
})
