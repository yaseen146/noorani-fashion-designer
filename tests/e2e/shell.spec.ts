import { test, expect } from '@playwright/test'
test('locale history uses client navigation and updates metadata', async ({
  page,
}) => {
  await page.goto('/about')
  await page.waitForSelector('html[data-hydrated]')
  await page.evaluate(() => {
    document.body.dataset.session = 'unchanged'
  })
  const language = page.locator('.mast select')
  await language.selectOption('hi')
  await expect(page).toHaveURL(/\/hi\/about$/)
  await expect(page).toHaveTitle(/हमारे बारे में/)
  await language.selectOption('mr')
  await expect(page.locator('html')).toHaveAttribute('lang', 'mr')
  await page.goBack()
  await expect(page.locator('html')).toHaveAttribute('lang', 'hi')
  await page.goForward()
  await expect(page).toHaveTitle(/आमच्याबद्दल/)
  await expect(page.locator('body')).toHaveAttribute(
    'data-session',
    'unchanged',
  )
  await expect
    .poll(() => page.evaluate(() => localStorage.getItem('noorani.language')))
    .toBe('mr')
})
test('responsive navigation and focus', async ({ page }, info) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  for (const width of [1440, 1024, 768, 390, 360]) {
    await page.setViewportSize({ width, height: width >= 1024 ? 900 : 844 })
    await page.goto('/')
    await page.waitForSelector('html[data-hydrated]')
    await page.evaluate(() => document.fonts.ready)
    if (width === 1440 || width === 390)
      await page.screenshot({ path: info.outputPath(width + '.png') })
    for (const locale of ['en', 'hi', 'mr']) {
      await page.locator('.mast select').selectOption(locale)
      await expect(page.locator('html')).toHaveAttribute('lang', locale)
      expect(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
      ).toBe(true)
    }
    await expect(page.locator('.floating')).toBeVisible({
      visible: width >= 768,
    })
    await expect(page.locator('.contactbar')).toBeVisible({
      visible: width < 768,
    })
  }
  const trigger = page.locator('.menuToggle')
  await trigger.focus()
  await page.keyboard.press('Enter')
  const dialog = page.locator('#mobile-menu')
  await expect(dialog).toBeVisible()
  await expect(dialog.locator('button')).toBeFocused()
  await expect(page.locator('body')).toHaveCSS('overflow', 'hidden')
  await expect(dialog).toHaveCSS('transition-duration', '0s')
  await page.keyboard.press('Escape')
  await expect(dialog).toBeHidden()
  await expect(trigger).toBeFocused()
  await trigger.click()
  await dialog.locator('a[href="/mr/services"]').click()
  await expect(dialog).toBeHidden()
  await expect(page).toHaveURL(/\/mr\/services$/)
  await expect(page).toHaveTitle(/^सेवा \|/)
  await expect(page.locator('body')).not.toHaveCSS('overflow', 'hidden')
  await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight))
  await expect(page.locator('header')).toHaveClass('compact')
  await page.locator('.back').click()
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(0)
})
test('preview policy matches static HTML and hydration', async ({ page }) => {
  const mode = await (await page.request.get('/build-mode.txt')).text()
  const errors: string[] = []
  page.on('pageerror', (e) => errors.push(e.message))
  page.on('console', (msg) => {
    if (msg.type() === 'error') errors.push(msg.text())
  })
  for (const path of ['/', '/hi/gallery', '/mr/']) {
    const response = await page.goto(path)
    await page.waitForSelector('html[data-hydrated]')
    expect((await response!.text()).includes('data-placeholder')).toBe(
      mode === 'preview',
    )
    await expect(page.locator('meta[name=robots]')).toHaveAttribute(
      'content',
      /noindex/,
    )
    await expect
      .poll(() => page.evaluate(() => localStorage.getItem('noorani.language')))
      .toBe(path === '/' ? 'en' : path.slice(1, 3))
    await expect(page.locator('[data-placeholder="BL-02"]')).toHaveCount(
      mode === 'preview' ? 2 : 0,
    )
  }
  expect(errors).toEqual([])
})
