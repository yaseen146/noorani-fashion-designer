import { lazy, Suspense, type ComponentType } from 'react'
import { useLocation } from 'react-router-dom'
import { LocaleProvider } from './context/LocaleProvider'
import type { i18n } from 'i18next'
import type { Locale } from './app/routes'
import { resolveRoute } from './app/routes'
import { Layout } from './layouts/Layout'
import FoundationPage from './pages/FoundationPage'
import { ErrorBoundary } from './components/ErrorBoundary'
const LazyGallery = lazy(() => import('./pages/Gallery'))
export default function App({
  Gallery = LazyGallery,
  instances,
}: {
  Gallery?: ComponentType
  instances: Record<Locale, i18n>
}) {
  const { pathname } = useLocation()
  const { locale, page } = resolveRoute(pathname)
  const instance = instances[locale]
  return (
    <LocaleProvider instance={instance}>
      <ErrorBoundary key={pathname} message={instance.t('common:error')}>
        <Layout locale={locale} page={page}>
          {page === 'gallery' ? (
            <Suspense fallback={<FoundationPage page={page} />}>
              <Gallery />
            </Suspense>
          ) : (
            <FoundationPage page={page} />
          )}
        </Layout>
      </ErrorBoundary>
    </LocaleProvider>
  )
}
