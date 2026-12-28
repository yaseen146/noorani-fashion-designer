import { showPlaceholders } from '@/config/preview'
import type { Asset } from '@/types/media'
import { useTranslation } from 'react-i18next'
export function ImagePlaceholder({ asset }: { asset: Asset }) {
  const { t } = useTranslation()
  if (!showPlaceholders || asset.status !== 'pending') return null
  return (
    <div
      data-placeholder={asset.id}
      className="mx-auto grid w-full max-w-xs place-items-center border"
      style={{ aspectRatio: asset.ratio.replace(':', ' / ') }}
    >
      {asset.id} — {t('common:pending')}
    </div>
  )
}
