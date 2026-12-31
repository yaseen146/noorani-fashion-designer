import { test, expect } from '@playwright/test'
import { navigation } from '../../src/data/navigation'
import { href } from '../../src/app/routes'
test('pricing, service anchors and enquiry URLs', async ({ page }) => {
  await page.goto('/services')
  await page.waitForSelector('html[data-hydrated]')
  await expect(page.locator('.service li')).toHaveCount(30)
  await page.locator('.jumps a').last().click()
  await expect(page).toHaveURL(/#SP$/)
  await page.goto('/pricing')
  await page.waitForSelector('html[data-hydrated]')
  await expect(page.locator('.prices details')).toHaveCount(6)
  await page.locator('summary').first().click()
  await expect(page.locator('details[open] a')).toHaveCount(4)
  expect(
    decodeURIComponent(
      (await page.locator('details[open] a').first().getAttribute('href')) ??
        '',
    ),
  ).toContain('Regular Blouses')
  await page.goto('/contact')
  await page.waitForSelector('html[data-hydrated]')
  await page.evaluate(() => {
    window.open = (url) => {
      document.body.dataset.request = String(url)
      return null
    }
  })
  const submit = page.locator('form button')
  await submit.click()
  await expect(page.locator('input[name=name]')).toBeFocused()
  await page.fill('[name=name]', 'A & B')
  await page.selectOption('[name=service]', 'BL1')
  await page.fill('[name=needs]', '   ')
  await submit.click()
  await expect(page.getByRole('alert')).toBeVisible()
  expect(await page.locator('body').getAttribute('data-request')).toBeNull()
  await page.fill('[name=needs]', 'Silk + lining')
  await submit.click()
  const url = new URL(
    (await page.locator('body').getAttribute('data-request')) ?? '',
  )
  expect(url.hostname).toBe('wa.me')
  for (const text of ['Designer Blouses', 'A & B', 'Silk + lining'])
    expect(url.searchParams.get('text')).toContain(text)
})
test('browse designs and filter questions', async ({ page }) => {
  const preview =
    (await (await page.request.get('/build-mode.txt')).text()) === 'preview'
  await page.goto('/gallery')
  await page.waitForSelector('html[data-hydrated]')
  await expect(page.locator('.masonry .view')).toHaveCount(preview ? 33 : 0)
  await page.locator('.filters button').last().click()
  await expect(page.locator('.filters button').last()).toHaveAttribute(
    'aria-pressed',
    'true',
  )
  if (preview) {
    await expect(page.locator('.masonry .view')).toHaveCount(5)
    await page.locator('.masonry .view').first().click()
    await expect(page.locator('dialog[open]')).toContainText('SP-01')
    await expect(page.locator('dialog[open] [aria-pressed]')).toHaveCount(0)
    await page.keyboard.press('Escape')
  }
  await page.goto('/faq')
  await page.waitForSelector('html[data-hydrated]')
  await page.getByRole('searchbox').fill('Delivery')
  await expect(page.locator('details')).toHaveCount(preview ? 1 : 0)
  await page.locator('.filters button').nth(1).click()
  await expect(page.locator('details')).toHaveCount(0)
  await page.getByText('Clear filters').click()
  await expect(page.getByRole('searchbox')).toHaveValue('')
  await expect(page.locator('details')).toHaveCount(preview ? 6 : 0)
})
test('responsive pages', async ({ page }, info) => {
  test.setTimeout(120000)
  for (const width of [1440, 768, 390]) {
    await page.setViewportSize({ width, height: width === 390 ? 844 : 900 })
    for (const id of navigation) {
      await page.goto(href('en', id))
      await page.waitForSelector('html[data-hydrated]')
      await page.evaluate(() => document.fonts.ready)
      expect(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
        id + ' ' + width,
      ).toBe(true)
      if (process.env.CAPTURE_PAGES && width !== 768)
        await page.screenshot({
          fullPage: true,
          style:
            'body{position:relative}.contactbar,.floating{position:absolute}',
          path: info.outputPath(id + '-' + width + '.png'),
        })
    }
  }
})
