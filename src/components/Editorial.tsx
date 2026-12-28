import { useTranslation } from 'react-i18next'
import { usePage } from '@/hooks/usePage'
import { ArrowUpRight } from 'lucide-react'
import { href } from '@/app/routes'
import { assets } from '@/config/assets'
import { business } from '@/config/business'
import { showPlaceholders } from '@/config/preview'
import { visible } from '@/data/catalogue'
import { contactLinks } from '@/integrations/contact'
import { ButtonLink, RouteLink } from './ui'
import { Appointment } from './Contact'
import { ResponsiveImage } from './Cards'
export function Photo({
  id,
  priority = false,
}: {
  id: string
  priority?: boolean
}) {
  if (!visible(id)) return null
  return (
    <ResponsiveImage
      asset={assets[id]}
      priority={priority}
      sizes="(min-width: 768px) 45vw, 100vw"
    />
  )
}
export function Intro({ banner }: { banner?: string }) {
  const { t, page } = usePage()
  return (
    <section
      className={'wrap pageIntro ' + (banner && visible(banner) ? 'duo' : '')}
    >
      <div>
        <div className="eyebrow">{t('place')}</div>
        <h1>{t(page + ':title')}</h1>
        <p>{t(page + ':description')}</p>
      </div>
      {banner && <Photo id={banner} priority />}
    </section>
  )
}
export function Booking() {
  const { t } = useTranslation()
  return (
    <section className="booking">
      <Photo id="BN-03" />
      <div className="wrap">
        <h2>{t('invite')}</h2>
        <Appointment />
      </div>
    </section>
  )
}
export function Enquiry({
  subject,
  quote = false,
}: {
  subject: string
  quote?: boolean
}) {
  const { t } = useTranslation()
  return (
    <ButtonLink
      aria-label={t(quote ? 'quote' : 'enquire') + ' — ' + subject}
      variant="text"
      href={
        contactLinks.whatsapp +
        '?text=' +
        encodeURIComponent(t(quote ? 'quote' : 'interest') + ' — ' + subject)
      }
    >
      {t(quote ? 'quote' : 'enquire')}
      <ArrowUpRight size={16} />
    </ButtonLink>
  )
}
export function LocationBlock({ home = false }: { home?: boolean }) {
  const { locale, t } = usePage()
  return (
    <section className="wrap blockSpace duo">
      <div>
        <h2>{t('visit')}</h2>
        <address lang="en">{business.address}</address>
        <a href={contactLinks.call}>{business.phone}</a>
        <p>
          {t('hours')} · {business.hours.opens} – {business.hours.closes} IST
          <br />
          {t('closed')}
        </p>
        {home ? (
          <RouteLink variant="outline" to={href(locale, 'contact')}>
            {t('contact:title')}
          </RouteLink>
        ) : (
          <button className="btn outline" disabled>
            {t('directions')} · {t('unavailable')}
          </button>
        )}
      </div>
      {showPlaceholders && (
        <div className="mapSpace" data-placeholder="map">
          {t('unavailable')}
        </div>
      )}
    </section>
  )
}
