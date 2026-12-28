import { it, expect } from 'vitest'
import { shopTime, validVisit, requestUrl } from '../../src/utils/appointments'
it('checks opening and closing boundaries in Kolkata and Friday closure', () => {
  for (const [time, expected] of [
    ['04:29', false],
    ['04:30', true],
    ['12:59', true],
    ['13:00', false],
  ] as const)
    expect(shopTime(new Date('2026-12-26T' + time + ':00Z')).open).toBe(
      expected,
    )
  expect(shopTime(new Date('2026-12-25T06:00:00Z')).open).toBe(false)
  expect(validVisit('2026-12-25', '2026-12-24')).toBe(false)
  expect(validVisit('2026-12-23', '2026-12-24')).toBe(false)
  expect(validVisit('', '2026-12-24')).toBe(true)
})
it('preserves Unicode and query punctuation inside one message', () => {
  const url = new URL(
    requestUrl('भेट', [
      ['Name', 'A&B + #'],
      ['Date', ''],
    ]),
  )
  expect(url.searchParams.get('text')).toBe('भेट\nName: A&B + #')
  expect(url.searchParams.size).toBe(1)
})
