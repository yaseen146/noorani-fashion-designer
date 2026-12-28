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
  const { t } = useTranslation()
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
      </main>
      <Footer />
      <WhatsAppButton />
      <MobileContactBar />
      {scrolled && <BackToTop />}
    </>
  )
}
