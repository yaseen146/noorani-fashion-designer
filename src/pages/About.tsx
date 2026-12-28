import { business } from '@/config/business'
import { showPlaceholders } from '@/config/preview'
import { Intro, Booking } from '@/components/Editorial'
import { usePage } from '@/hooks/usePage'
export default function About() {
  const { t } = usePage()
  return (
    <>
      <Intro banner="BN-01" />
      <div className="wrap reading center">
        <h2>{t('custom')}</h2>
        <p>{t('story')}</p>
        {(business.ownerSpellingVerified || showPlaceholders) && (
          <section>
            <div className="eyebrow">{t('founder')}</div>
            <h2>{business.owner}</h2>
            {!business.ownerSpellingVerified && (
              <small data-placeholder="owner">{t('spelling')}</small>
            )}
          </section>
        )}
        <div className="years">{t('years')}</div>
        <h2>{t('craft')}</h2>
        <p>{t('philosophy')}</p>
      </div>
      <Booking />
    </>
  )
}
