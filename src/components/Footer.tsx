import { Link, useLocation } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { business } from '@/config/business'
import { contactLinks } from '@/integrations/contact'
import { categories } from '@/data/services'
import { href, resolveRoute } from '@/app/routes'
import { Navigation } from './Navbar'
export function Footer() {
  const { locale } = resolveRoute(useLocation().pathname)
  const { t } = useTranslation()
  return (
    <footer>
      <div className="wrap">
        <div className="columns">
          <div className="signature">
            <img src="/svg/noorani-stacked-on-noir.svg" alt={business.name} />
            <p>
              {t('line1')} {t('line2')}
            </p>
          </div>
          <div>
            <h2>{t('nav')}</h2>
            <Navigation />
          </div>
          <div>
            <h2>{t('services')}</h2>
            {Object.keys(categories).map((id) => (
              <Link key={id} to={href(locale, 'services') + '#' + id}>
                {t(id)}
              </Link>
            ))}
          </div>
          <div>
            <h2>{t('visit')}</h2>
            <address>{business.address}</address>
            <a href={contactLinks.call}>{business.phone}</a>
            <a href={contactLinks.whatsapp}>WhatsApp</a>
            <p>
              {t('hours')}
              <br />
              {business.hours.opens} – {business.hours.closes} IST
              <br />
              {t('closed')}
            </p>
          </div>
        </div>
        <div className="copyright">
          <span>
            © {new Date().getUTCFullYear()} {business.name}
          </span>
          <Link to={href(locale, 'privacy')}>{t('privacy:title')}</Link>
        </div>
      </div>
    </footer>
  )
}
