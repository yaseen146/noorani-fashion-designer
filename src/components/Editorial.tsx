import { useTranslation } from 'react-i18next'
import { usePage } from '@/hooks/usePage'
import { ArrowUpRight } from 'lucide-react'
import { href } from '@/app/routes'
import { assets } from '@/config/assets'
import { business, social } from '@/config/business'
import { useState } from 'react'
import { visible } from '@/data/catalogue'
import { contactLinks, directions, mapEmbed } from '@/integrations/contact'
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
function MapPanel({ src }: { src: string }) {
  const { t } = useTranslation()
  const [state, setState] = useState<'idle' | 'open' | 'failed'>('idle')
  return (
    <div className="mapPanel">
      {state === 'open' ? (
        <iframe
          src={src}
          title={t('mapTitle')}
          loading="lazy"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
          ref={(frame) => {
            if (!frame) return
            const fail = () => setState('failed')
            frame.addEventListener('error', fail)
            return () => frame.removeEventListener('error', fail)
          }}
        />
      ) : (
        <div className="mapSpace">
          {state === 'failed' && <span role="status">{t('mapError')}</span>}
          <button
            className="btn outline"
            type="button"
            onClick={() => setState('open')}
          >
            {t('loadMap')}
          </button>
        </div>
      )}
      <small>{t('mapPending')}</small>
      <a
        className="btn text"
        target="_blank"
        rel="noopener noreferrer"
        href={social.mapCandidate}
      >
        {t('directMap')}
      </a>
    </div>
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
        <div className="actions">
          {home && (
            <RouteLink variant="outline" to={href(locale, 'contact')}>
              {t('contact:title')}
            </RouteLink>
          )}
          {directions ? (
            <ButtonLink
              variant="outline"
              target="_blank"
              rel="noopener noreferrer"
              href={directions}
            >
              {t('directions')}
            </ButtonLink>
          ) : (
            !home && (
              <button className="btn outline" disabled>
                {t('directions')} · {t('unavailable')}
              </button>
            )
          )}
        </div>
        {social.viewReviews && (
          <a
            className="btn text"
            target="_blank"
            rel="noopener noreferrer"
            href={social.viewReviews}
          >
            {t('readReviews')}
          </a>
        )}
      </div>
      {mapEmbed && <MapPanel src={mapEmbed} />}
    </section>
  )
}
