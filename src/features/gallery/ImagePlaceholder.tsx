import { showPlaceholders } from '@/config/preview'
import type { Asset } from '@/types/media'
import { useTranslation } from 'react-i18next'
export function ImagePlaceholder({ asset }: { asset: Asset }) {
  const { t } = useTranslation()
  if (!showPlaceholders || asset.status !== 'pending') return null
  return (
    <div
      data-placeholder={asset.id}
      className="photo-slot"
      style={{ aspectRatio: asset.ratio.replace(':', ' / ') }}
    >
      <span>{asset.id}</span>
      <small>{t('common:pending')}</small>
    </div>
  )
}
