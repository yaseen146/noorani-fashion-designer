import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { navigation, type Page } from '@/data/navigation'
import { href, type Locale } from '@/app/routes'
import { business } from '@/config/business'
import { useDocument } from '@/hooks/useDocument'
import type { ReactNode } from 'react'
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
  useDocument(
    locale,
    t(page + ':title') + ' | ' + business.name,
    t(page + ':description'),
  )
  return (
    <main className="space-y-4 px-4 text-center">
      <p>{business.name}</p>
      <nav aria-label={t('common:nav')}>
        {navigation.map((id) => (
          <Link
            key={id}
            to={href(locale, id)}
            aria-current={page === id ? 'page' : undefined}
          >
            {t(id + ':title')}
          </Link>
        ))}
      </nav>
      {children}
      <p>{t('common:progress')}</p>
    </main>
  )
}
