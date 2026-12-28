import { usePage } from '@/hooks/usePage'
import { RouteLink } from '@/components/ui'
import { href } from '@/app/routes'
export default function NotFound() {
  const { t, locale } = usePage()
  return (
    <section className="intro">
      <div className="wrap">
        <div className="eyebrow">404</div>
        <h1>{t('missing:title')}</h1>
        <p>{t('missing:description')}</p>
        <div className="actions">
          <RouteLink to={href(locale, 'home')}>{t('home')}</RouteLink>
          <RouteLink variant="outline" to={href(locale, 'services')}>
            {t('services')}
          </RouteLink>
        </div>
      </div>
    </section>
  )
}
