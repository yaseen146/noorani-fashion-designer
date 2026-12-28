import { test, expect, type Locator } from '@playwright/test'
async function swipe(target: Locator) {
  await target.evaluate((el) => {
    const emit = (type: string, x: number) => {
      const touch = { identifier: 1, clientX: x, clientY: 180 }
      el.dispatchEvent(
        Object.assign(new Event(type, { bubbles: true }), {
          touches: type === 'touchstart' ? [touch] : [],
          changedTouches: [touch],
        }),
      )
    }
    emit('touchstart', 260)
    emit('touchend', 40)
  })
}
test('featured navigation and filtered viewer', async ({ page }, info) => {
  const preview =
    (await (await page.request.get('/build-mode.txt')).text()) === 'preview'
  await page.goto('/gallery')
  await page.waitForSelector('html[data-hydrated]')
  await expect(page.locator('html')).toHaveAttribute('lang', 'en')
  if (!preview) {
    await expect(page.locator('.featured')).toHaveCount(0)
    return
  }
  const carousel = page.locator('.featured')
  await carousel.focus()
  await page.keyboard.press('ArrowRight')
  await expect(carousel.locator('.active')).toContainText('BL-03')
  await carousel.getByRole('button', { name: 'Previous design' }).click()
  await expect(carousel.locator('.active')).toContainText('BL-02')
  await swipe(carousel)
  await expect(carousel.locator('.active')).toContainText('BL-03')
  await page.setViewportSize({ width: 390, height: 844 })
  await page.locator('.filters button').last().click()
  const cards = page.locator('.masonry .view')
  await expect(cards).toHaveCount(5)
  await cards.first().click()
  const viewer = page.locator('dialog.viewer')
  await expect(viewer).toBeVisible()
  await page.keyboard.press('ArrowLeft')
  await expect(viewer).toContainText('SP-05')
  await swipe(viewer)
  await expect(viewer).toContainText('SP-01')
  await viewer.getByRole('button', { name: 'Next design' }).click()
  await expect(viewer.getByRole('link')).toHaveAttribute('href', /SP-02/)
  await expect(page.locator('body')).toHaveCSS('overflow', 'hidden')
  if (process.env.CAPTURE_EXPERIENCE)
    await page.screenshot({
      path: info.outputPath('viewer.png'),
      animations: 'disabled',
    })
  await page.keyboard.press('Escape')
  await expect(cards.first()).toBeFocused()
})
test('static silk fallback and route cleanup', async ({ page }) => {
  await page.addInitScript(() =>
    Object.defineProperty(window, 'WebGL2RenderingContext', {
      value: undefined,
    }),
  )
  await page.goto('/')
  await page.waitForSelector('html[data-hydrated]')
  await expect
    .poll(() => page.evaluate(() => sessionStorage.getItem('nf-intro')))
    .toBe('1')
  await expect(page.locator('.silk')).toBeVisible()
  await page.locator('header nav a[href="/about"]').first().click()
  await expect(page.locator('main h1')).toHaveText('About Us')
  await expect(page.locator('main')).toBeFocused()
  await expect(page.locator('.openingMark,.silk')).toHaveCount(0)
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goBack()
  await expect(page.locator('.hero')).toBeVisible()
  await expect(page.locator('.silk canvas,.openingMark')).toHaveCount(0)
  await expect
    .poll(() =>
      page.evaluate(
        () =>
          performance
            .getEntriesByType('resource')
            .filter((r) => r.name.includes('Fabric-')).length,
      ),
    )
    .toBe(0)
})

test('restores position after a page change', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/services')
  await page.waitForSelector('html[data-hydrated]')
  await expect
    .poll(() => page.evaluate(() => localStorage.getItem('noorani.language')))
    .toBe('en')
  await page.evaluate(() => window.scrollTo(0, 450))
  await expect(page.locator('header')).toHaveClass('compact')
  const top = await page.evaluate(() => scrollY)
  // Locator.click scrolls the sticky link's original layout box into view.
  const link = await page
    .locator('header > nav a[href="/pricing"]')
    .boundingBox()
  if (!link) throw Error('Pricing link is missing')
  await page.mouse.click(link.x + link.width / 2, link.y + link.height / 2)
  await expect(page.locator('.prices')).toBeVisible()
  await page.goBack()
  await expect(page.locator('.service').first()).toBeAttached()
  await expect.poll(() => page.evaluate(() => scrollY)).toBeCloseTo(top, -1)
})
