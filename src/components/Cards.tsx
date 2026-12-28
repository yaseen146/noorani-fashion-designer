import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import type { Asset } from '@/types/media'
import { hasModelView } from '@/utils/media'
import { ImagePlaceholder } from '@/features/gallery/ImagePlaceholder'
import { Card, ButtonLink, Accordion, Feedback } from './ui'
import { contactLinks } from '@/integrations/contact'
export function ResponsiveImage({
  asset,
  model = false,
  sizes = '100vw',
  priority = false,
}: {
  asset: Asset
  model?: boolean
  sizes?: string
  priority?: boolean
}) {
  const { t } = useTranslation()
  const [failed, setFailed] = useState('')
  const useModel = model && hasModelView(asset)
  const variant = useModel ? asset.model : asset.actual
  if (asset.status === 'pending') return <ImagePlaceholder asset={asset} />
  if (asset.status === 'excluded') return null
  const source = variant?.sources[0]
  if (!variant || !source || failed === source.src)
    return <Feedback state="empty" />
  return (
    <figure>
      <img
        alt={t(variant.altKey)}
        width={source.width}
        height={source.height}
        loading={priority ? 'eager' : 'lazy'}
        fetchPriority={priority ? 'high' : 'auto'}
        src={source.src}
        sizes={sizes}
        srcSet={variant.sources
          .map((s) => s.src + ' ' + s.width + 'w')
          .join(', ')}
        onError={() => setFailed(source.src)}
      />
      {useModel && <figcaption>{t('ai')}</figcaption>}
    </figure>
  )
}
export function OutfitCard({
  asset,
  title,
  onView,
}: {
  asset: Asset
  title: string
  onView?: () => void
}) {
  return (
    <Card title={title}>
      <ResponsiveImage asset={asset} />
      {onView && (
        <button type="button" onClick={onView}>
          {title}
        </button>
      )}
    </Card>
  )
}
export function ServiceCard({
  title,
  items,
}: {
  title: string
  items: readonly string[]
}) {
  return (
    <Card title={title}>
      <ul>
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </Card>
  )
}
export function PricingCard({
  title,
  amount,
}: {
  title: string
  amount: number | null
}) {
  const { t, i18n } = useTranslation()
  return (
    <Accordion title={title}>
      {amount !== null && (
        <p>
          {new Intl.NumberFormat(i18n.language + '-IN', {
            style: 'currency',
            currency: 'INR',
          }).format(amount)}
        </p>
      )}
      <ButtonLink
        variant="text"
        href={
          contactLinks.whatsapp +
          '?text=' +
          encodeURIComponent(t('quote') + ' — ' + title)
        }
      >
        {t('quote')}
      </ButtonLink>
    </Accordion>
  )
}
