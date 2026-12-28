import { PageEntry } from './animations/PageEntry'
import { Suspense, type ComponentType } from 'react'
import { useLocation } from 'react-router-dom'
import type { i18n } from 'i18next'
import { LocaleProvider } from './context/LocaleProvider'
import { resolveRoute, type Locale } from './app/routes'
import type { Page } from './data/navigation'
import { deferred } from './app/loaders'
import { Layout } from './layouts/Layout'
import { Feedback } from './components/ui'
import { ErrorBoundary } from './components/ErrorBoundary'
export default function App({
  instances,
  initial,
  initialPage,
}: {
  instances: Record<Locale, i18n>
  initial: ComponentType
  initialPage: Page
}) {
  const { pathname } = useLocation()
  const { locale, page } = resolveRoute(pathname)
  const instance = instances[locale]
  const Content = page === initialPage ? initial : deferred[page]
  return (
    <LocaleProvider instance={instance}>
      <ErrorBoundary key={pathname} message={instance.t('common:error')}>
        <Layout locale={locale} page={page}>
          <Suspense fallback={<Feedback state="loading" />}>
            <PageEntry>
              <Content />
            </PageEntry>
          </Suspense>
        </Layout>
      </ErrorBoundary>
    </LocaleProvider>
  )
}
