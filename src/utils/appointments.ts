import { business } from '@/config/business'
import { contactLinks } from '@/integrations/contact'
const schedule = business.hours
export function shopTime(now: Date) {
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone: schedule.zone,
    weekday: 'long',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
  }).formatToParts(now)
  const { weekday, hour, minute, year, month, day } = Object.fromEntries(
    parts.map((p) => [p.type, p.value]),
  )
  const time = hour + ':' + minute
  return {
    date: [year, month, day].join('-'),
    open:
      weekday !== schedule.closedDay &&
      time >= schedule.opens &&
      time < schedule.closes,
  }
}
export function validVisit(date: string, today: string) {
  if (!date) return true
  const visit = new Date(date + 'T12:00:00Z')
  return (
    Number.isFinite(visit.getTime()) &&
    visit.toISOString().slice(0, 10) === date &&
    date >= today &&
    visit.toLocaleDateString('en-US', {
      weekday: 'long',
      timeZone: schedule.zone,
    }) !== schedule.closedDay
  )
}
export function requestUrl(message: string, fields: [string, string][]) {
  const text = [
    message,
    ...fields
      .filter(([, v]) => v)
      .map(([label, value]) => label + ': ' + value),
  ].join('\n')
  return contactLinks.whatsapp + '?text=' + encodeURIComponent(text)
}
