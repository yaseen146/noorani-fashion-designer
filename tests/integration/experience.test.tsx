import { it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import { LocaleProvider } from '../../src/context/LocaleProvider'
import { translations } from '../../src/i18n/config'
import { ReviewCarousel } from '../../src/features/ReviewCarousel'
import { Variants } from '../../src/features/gallery/Viewer'
import type { Asset } from '../../src/types/media'
it('presents the original and labeled translation, supports review navigation and hides unverified links', async () => {
  const user = userEvent.setup()
  render(
    <MemoryRouter>
      <LocaleProvider instance={await translations('en')}>
        <ReviewCarousel
          entries={[
            {
              text: '[original fixture]',
              language: 'mr',
              translations: { en: '[translated fixture]' },
              attribution: 'fixture A',
            },
            { text: '[second fixture]', attribution: 'fixture B' },
          ]}
        />
      </LocaleProvider>
    </MemoryRouter>,
  )
  expect(screen.getByText('[original fixture]')).toHaveAttribute('lang', 'mr')
  expect(screen.getByText('Translation')).toBeVisible()
  expect(
    screen.getByRole('link', { name: 'View Google reviews' }),
  ).toHaveAttribute('href', expect.stringContaining('Noorani+Fashion+Designer'))
  expect(screen.queryByRole('link', { name: 'Write a review' })).toBeNull()
  await user.click(screen.getByRole('button', { name: 'Next review' }))
  expect(screen.getByText('fixture B')).toBeVisible()
})
it('requires a reviewed pair and labels a model view', async () => {
  const user = userEvent.setup()
  const instance = await translations('en')
  const variant = (src: string) => ({
    altKey: 'custom',
    sources: [{ src, width: 300, height: 400 }],
  })
  const asset: Asset = {
    id: 'test',
    name: 'fixture',
    ratio: '3:4',
    status: 'ready',
    actual: variant('/test-a'),
    model: variant('/test-b'),
    modelPairApproved: false,
  }
  const tree = (approved: boolean) => (
    <MemoryRouter>
      <LocaleProvider instance={instance}>
        <Variants asset={{ ...asset, modelPairApproved: approved }} />
      </LocaleProvider>
    </MemoryRouter>
  )
  const { rerender } = render(tree(false))
  expect(screen.queryByRole('button')).toBeNull()
  rerender(tree(true))
  await user.click(screen.getByRole('button', { name: 'Model view' }))
  expect(screen.getByRole('img')).toHaveAttribute('src', '/test-b')
  expect(screen.getByText('AI-generated styling visualisation')).toBeVisible()
  await user.click(screen.getByRole('button', { name: 'Actual outfit' }))
  expect(screen.getByRole('img')).toHaveAttribute('src', '/test-a')
})
