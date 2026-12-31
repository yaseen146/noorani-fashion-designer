import { it, expect } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import { translations } from '../../src/i18n/config'
import { LocaleProvider } from '../../src/context/LocaleProvider'
import { assets } from '../../src/config/assets'
import { ResponsiveImage } from '../../src/components/Cards'
it('reserves the specialised photo ratio after a network error', async () => {
  const { container } = render(
    <LocaleProvider instance={await translations('en')}>
      <ResponsiveImage
        asset={{
          ...assets['SP-01'],
          status: 'ready',
          actual: {
            altKey: 'custom',
            sources: [{ src: '/fixture', width: 400, height: 300 }],
          },
        }}
      />
    </LocaleProvider>,
  )
  expect(container.firstElementChild).toHaveStyle({ aspectRatio: '4 / 3' })
  fireEvent.error(screen.getByRole('img'))
  expect(container.firstElementChild).toHaveStyle({ aspectRatio: '4 / 3' })
  expect(screen.getByRole('status')).toBeVisible()
})
