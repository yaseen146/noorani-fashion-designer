import { it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import { prepare } from '../../src/app/prepare'
it('uses the URL over storage and navigates within the locale', async () => {
  localStorage.setItem('noorani.language', 'en')
  const user = userEvent.setup()
  const path = '/hi/gallery'
  render(
    <MemoryRouter initialEntries={[path]}>
      {(await prepare(path)).content}
    </MemoryRouter>,
  )
  expect(screen.getByText(/BL-02/)).toHaveStyle({ aspectRatio: '3 / 4' })
  expect(localStorage.getItem('noorani.language')).toBe('hi')
  await user.click(screen.getAllByRole('link', { name: 'सेवाएँ' })[0])
  expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('सेवाएँ')
  expect(document.documentElement.lang).toBe('hi')
})
