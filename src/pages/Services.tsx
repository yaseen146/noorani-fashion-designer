import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { groups, covers } from '@/data/catalogue'
import { services } from '@/data/services'
import { Intro, Photo, Enquiry, Booking } from '@/components/Editorial'
import { usePage } from '@/hooks/usePage'
export default function Services() {
  const { t } = usePage()
  const { hash } = useLocation()
  useEffect(() => {
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView?.()
  }, [hash])
  return (
    <>
      <Intro banner="BN-04" />
      <div className="wrap">
        <nav className="jumps" aria-label={t('services')}>
          {groups.map((group) => (
            <a key={group} href={'#' + group}>
              {t(group)}
            </a>
          ))}
        </nav>
        {groups.map((group) => (
          <section key={group} id={group} className="service duo">
            <Photo id={covers[group]} />
            <div>
              <h2>{t(group)}</h2>
              <ul>
                {services[group].map((name, i) => (
                  <li key={name}>
                    <span>{t(group + i)}</span>{' '}
                    <Enquiry subject={t(group + i)} />
                  </li>
                ))}
              </ul>
              <Enquiry subject={t(group)} />
            </div>
          </section>
        ))}
      </div>
      <Booking />
    </>
  )
}
