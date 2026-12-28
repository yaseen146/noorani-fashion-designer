import { useState } from 'react'
import { faq } from '@/data/content'
import { showPlaceholders } from '@/config/preview'
import { Intro } from '@/components/Editorial'
import { usePage } from '@/hooks/usePage'
import {
  Accordion,
  CategoryFilter,
  RouteLink,
  ButtonLink,
  Button,
} from '@/components/ui'
import { href } from '@/app/routes'
import { contactLinks } from '@/integrations/contact'
const topics = [
  'tailoring',
  'pricing',
  'fitting',
  'delivery',
  'appointments',
  'shop',
]
export default function FAQ() {
  const { t, locale } = usePage()
  const [filter, setFilter] = useState('all')
  const [query, setQuery] = useState('')
  const entries =
    faq.status === 'approved'
      ? faq.entries.map(({ category, id, translationKey }) => ({
          id,
          category,
          question: t(translationKey + '.question'),
          answer: t(translationKey + '.answer'),
        }))
      : showPlaceholders
        ? topics.map((category) => ({
            id: category,
            category,
            question: t(category) + ' · ' + t('pendingReview'),
            answer: t('faq:description'),
          }))
        : []
  const matches = entries.filter(
    (item) =>
      (filter === 'all' || filter === item.category) &&
      (item.question + ' ' + item.answer)
        .toLocaleLowerCase(locale)
        .includes(query.trim().toLocaleLowerCase(locale)),
  )
  return (
    <>
      <Intro />
      <div className="wrap reading">
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          aria-label={t('search')}
          placeholder={t('search')}
        />
        <CategoryFilter
          value={filter}
          options={['all', ...topics].map((id) => ({ id, label: t(id) }))}
          label={t('faq')}
          onChange={setFilter}
        />
        <div
          className="answers"
          key={filter + query}
          aria-live="polite"
          data-placeholder={
            showPlaceholders && faq.status === 'pending' ? 'faq' : undefined
          }
        >
          {matches.map((item) => (
            <Accordion key={item.id} title={item.question}>
              {item.answer}
            </Accordion>
          ))}
          {!matches.length && (
            <p role="status">{entries.length ? t('none') : t('empty')}</p>
          )}
          {(filter !== 'all' || query) && (
            <Button
              variant="text"
              onClick={() => {
                setFilter('all')
                setQuery('')
              }}
            >
              {t('reset')}
            </Button>
          )}
        </div>
        <div className="actions">
          <RouteLink variant="outline" to={href(locale, 'services')}>
            {t('services')}
          </RouteLink>
          <RouteLink variant="outline" to={href(locale, 'pricing')}>
            {t('pricing')}
          </RouteLink>
          <ButtonLink href={contactLinks.whatsapp}>{t('enquire')}</ButtonLink>
        </div>
      </div>
    </>
  )
}
