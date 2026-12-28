import { lazy, Suspense, type ComponentType } from 'react'
import { useLocation } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { resolveRoute } from './app/routes'
import { Layout } from './layouts/Layout'
import FoundationPage from './pages/FoundationPage'
import { ErrorBoundary } from './components/ErrorBoundary'
const LazyGallery = lazy(() => import('./pages/Gallery'))
export default function App({
  Gallery = LazyGallery,
}: {
  Gallery?: ComponentType
}) {
  const { pathname } = useLocation()
  const { locale, page } = resolveRoute(pathname)
  const { t } = useTranslation()
  return (
    <ErrorBoundary key={pathname} message={t('common:error')}>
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
  )
}
