import { useTranslation } from 'react-i18next'
import type { Page } from '@/data/navigation'
export default function FoundationPage({ page }: { page: Page }) {
  const { t } = useTranslation()
  return (
    <>
      <h1 className="text-3xl font-bold">{t(page + ':title')}</h1>
      <p>{t(page + ':description')}</p>
    </>
  )
}
