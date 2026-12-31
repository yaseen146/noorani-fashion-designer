import { designPreview } from '@/config/preview'
import { useScrollHistory } from '@/hooks/useScrollHistory'
import { Link } from 'react-router-dom'
import { href } from '@/app/routes'
import { useEffect, useState, type ReactNode } from 'react'
import { useTranslation } from 'react-i18next'
import type { Page } from '@/data/navigation'
import type { Locale } from '@/app/routes'
import { business } from '@/config/business'
import { useDocument } from '@/hooks/useDocument'
import { Navbar } from '@/components/Navbar'
import { Footer } from '@/components/Footer'
import {
  WhatsAppButton,
  MobileContactBar,
  BackToTop,
} from '@/components/Contact'
export function Layout({
  locale,
  page,
  children,
}: {
  locale: Locale
  page: Page
  children: ReactNode
}) {
  useScrollHistory()
  const { t } = useTranslation()
  const [scrolled, setScrolled] = useState(false)
  const suggestion = useDocument(
    locale,
    page,
    t(page + ':title') + ' | ' + business.name,
    t(page + ':description'),
  )
  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 80)
    update()
    window.addEventListener('scroll', update, { passive: true })
    return () => window.removeEventListener('scroll', update)
  }, [])
  return (
    <>
      <div id="top" tabIndex={-1} />
      <a className="skip" href="#content">
        {t('skip')}
      </a>
      {designPreview && (
        <aside className="previewNote">{t('previewNote')}</aside>
      )}
      <Navbar compact={scrolled} />
      <main id="content" tabIndex={-1}>
        {suggestion && (
          <div className="center wash">
            <Link
              className="btn text"
              lang={suggestion}
              to={href(suggestion, 'home')}
            >
              {t('continueLanguage', { lng: suggestion })}
            </Link>
          </div>
        )}
        {children}
      </main>
      <Footer />
      <WhatsAppButton />
      <MobileContactBar />
      {scrolled && <BackToTop />}
    </>
  )
}
