import { useTranslation } from 'react-i18next'
import { useLocation } from 'react-router-dom'
import { resolveRoute } from '@/app/routes'
export function usePage() {
  const { t } = useTranslation()
  return { t, ...resolveRoute(useLocation().pathname) }
}
