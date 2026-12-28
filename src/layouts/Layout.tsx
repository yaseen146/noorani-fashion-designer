import { useLocation, useNavigationType } from 'react-router-dom'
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
import { showPlaceholders } from '@/config/preview'
import { Showcase } from '@/features/Showcase'
export function Layout({
  locale,
  page,
  children,
}: {
  locale: Locale
  page: Page
  children: ReactNode
}) {
  const { t } = useTranslation()
  const location = useLocation()
  const navigation = useNavigationType()
  useEffect(() => {
    if (location.hash)
      document.getElementById(location.hash.slice(1))?.scrollIntoView?.()
    else if (navigation === 'PUSH' && window.scrollY)
      window.scrollTo({ top: 0, behavior: 'instant' })
  }, [location, navigation])
  const [scrolled, setScrolled] = useState(false)
  useDocument(
    locale,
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
      <Navbar compact={scrolled} />
      <main id="content" tabIndex={-1}>
        {children}
        {showPlaceholders && page === 'home' && <Showcase />}
      </main>
      <Footer />
      <WhatsAppButton />
      <MobileContactBar />
      {scrolled && <BackToTop />}
    </>
  )
}
