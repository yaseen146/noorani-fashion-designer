import { mapEmbed } from '@/integrations/contact'
import { Intro } from '@/components/Editorial'
import { usePage } from '@/hooks/usePage'
import { href } from '@/app/routes'
import { Link } from 'react-router-dom'
const topics = ['storage', 'messages', 'external']
export default function Privacy() {
  const { locale, t } = usePage()
  return (
    <>
      <Intro />
      <div className="wrap privacy">
        <nav aria-label={t('privacy:title')}>
          {topics.map((key) => (
            <a key={key} href={'#' + key}>
              {t(key)}
            </a>
          ))}
        </nav>
        <div>
          {topics.map((key) => (
            <section id={key} key={key}>
              <h2>{t(key)}</h2>
              <p>{t(key + 'Text')}</p>
              {key === 'external' && (
                <p>{t(mapEmbed ? 'mapPrivacy' : 'reviewPrivacy')}</p>
              )}
            </section>
          ))}
          <Link className="under" to={href(locale, 'contact')}>
            {t('contact:title')}
          </Link>
        </div>
      </div>
    </>
  )
}
