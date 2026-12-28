import { useTranslation } from 'react-i18next'
import { ArrowRight } from 'lucide-react'
import { useLocation } from 'react-router-dom'
import type { Page } from '@/data/navigation'
import { href, resolveRoute } from '@/app/routes'
import { RouteLink } from '@/components/ui'
import { categories } from '@/data/services'
export default function FoundationPage({ page }: { page: Page }) {
  const { t } = useTranslation()
  const { locale } = resolveRoute(useLocation().pathname)
  const home = page === 'home'
  return (
    <section className="intro">
      <div className="thread left" aria-hidden="true" />
      <div className="thread right" aria-hidden="true" />
      <div className="wrap">
        <div className="ornament">
          <img
            src="/svg/noorani-emblem-on-ivory.svg"
            alt=""
            width="64"
            height="64"
          />
        </div>
        <h1>
          {home ? (
            <>
              {t('line1')} <em>{t('line2')}</em>
            </>
          ) : (
            t(page + ':title')
          )}
        </h1>
        <p>{t(page + ':description')}</p>
        {home && (
          <RouteLink to={href(locale, 'gallery')}>
            {t('explore')}
            <ArrowRight size={18} />
          </RouteLink>
        )}
        {page === 'missing' && (
          <RouteLink to={href(locale, 'home')}>{t('home')}</RouteLink>
        )}
        {page === 'services' && (
          <ul>
            {Object.keys(categories).map((id) => (
              <li key={id} id={id}>
                {t(id)}
              </li>
            ))}
          </ul>
        )}
        <small>{t('progress')}</small>
      </div>
    </section>
  )
}
