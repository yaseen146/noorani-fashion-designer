import { approvals } from '@/config/business'
import { HomeEffects } from '@/animations/HomeEffects'
import { ReviewCarousel } from '@/features/ReviewCarousel'
import { Link } from 'react-router-dom'
import { ArrowUpRight, Scissors, MapPin, Layers, Clock } from 'lucide-react'
import { href } from '@/app/routes'
import { selectHero } from '@/config/assets'
import { showPlaceholders } from '@/config/preview'
import { groups, covers, visible } from '@/data/catalogue'
import { reviews } from '@/data/content'
import { Appointment } from '@/components/Contact'
import { Photo, LocationBlock, Booking } from '@/components/Editorial'
import { usePage } from '@/hooks/usePage'
import { ResponsiveImage } from '@/components/Cards'
import { RouteLink } from '@/components/ui'
import { Featured } from '@/features/gallery/Designs'
export default function Home() {
  const { t, locale } = usePage()
  const hero = selectHero()
  const approved = reviews.status === 'approved' && reviews.entries.length > 0
  return (
    <>
      <div className="heroFrame">
        <HomeEffects />
        <section className="wrap hero duo">
          <div>
            <div className="eyebrow">{t('place')}</div>
            <h1>
              <span>{t('line1')}</span> <em>{t('line2')}</em>
            </h1>
            <p>{t('home:description')}</p>
            <div className="actions">
              <Appointment />
              <RouteLink variant="outline" to={href(locale, 'gallery')}>
                {t('explore')}
              </RouteLink>
            </div>
          </div>
          {(showPlaceholders || hero.status === 'ready') && (
            <div className="portrait" data-fabric-slot="">
              <ResponsiveImage
                asset={hero}
                model
                priority
                sizes="(min-width:768px) 43vw, 100vw"
              />
            </div>
          )}
        </section>
      </div>
      <ul className="highlights">
        {[Clock, Scissors, Layers, MapPin].map((Icon, i) => (
          <li key={i}>
            <Icon />
            {t(['years', 'custom', 'range', 'place'][i])}
          </li>
        ))}
      </ul>
      <section className="wrap blockSpace">
        <h2>{t('services')}</h2>
        <div className="tiles">
          {groups.map((group) => (
            <Link key={group} to={href(locale, 'services') + '#' + group}>
              <Photo id={covers[group]} />
              <h3>
                {t(group)}
                <ArrowUpRight />
              </h3>
            </Link>
          ))}
        </div>
      </section>
      <section className="wash">
        <div className="wrap blockSpace duo">
          {visible('BN-01') && <Photo id="BN-01" />}
          <div>
            <h2>{t('craft')}</h2>
            <p>{t('story')}</p>
            <RouteLink variant="outline" to={href(locale, 'about')}>
              {t('about:title')}
            </RouteLink>
          </div>
        </div>
      </section>
      <Featured />
      {(approvals.journey || showPlaceholders) && (
        <section
          className="wrap blockSpace"
          data-placeholder={approvals.journey ? undefined : 'journey'}
        >
          <h2>{t('journey')}</h2>
          {!approvals.journey && <p>{t('pendingReview')}</p>}
          <ol className="steps">
            {['consult', 'measure', 'stitch', 'fit'].map((step, i) => (
              <li key={step}>
                <Photo id={'PR-0' + (i + 1)} />
                <h3>
                  {i + 1}. {t(step)}
                </h3>
              </li>
            ))}
          </ol>
        </section>
      )}
      {(approved || showPlaceholders) && (
        <section className="wash blockSpace center">
          <h2>{t('reviews')}</h2>
          {approved ? (
            <ReviewCarousel entries={reviews.entries} />
          ) : (
            <p data-placeholder="reviews">{t('pendingReview')}</p>
          )}
        </section>
      )}
      <Booking />
      <LocationBlock home />
    </>
  )
}
