import { useRef, useEffect, useState } from 'react'
import { X } from 'lucide-react'
import { useSlides } from '@/hooks/useSlides'
import { usePage } from '@/hooks/usePage'
import { hasModelView } from '@/utils/media'
import { assets } from '@/config/assets'
import { designKey } from '@/data/catalogue'
import { SlideControls } from '@/components/SlideControls'
import { ResponsiveImage } from '@/components/Cards'
import { Enquiry } from '@/components/Editorial'
import type { Asset } from '@/types/media'
export function Variants({ asset }: { asset: Asset }) {
  const { t } = usePage()
  const [model, setModel] = useState(false)
  return (
    <>
      <div className="viewerMedia" key={String(model)}>
        <ResponsiveImage
          asset={asset}
          model={model}
          priority
          sizes="(min-width:768px) 55vw, 100vw"
        />
      </div>
      {hasModelView(asset) && (
        <div className="actions">
          {['actual', 'model'].map((key, i) => (
            <button
              type="button"
              className="btn outline"
              key={key}
              aria-pressed={model === Boolean(i)}
              onClick={() => setModel(Boolean(i))}
            >
              {t(key)}
            </button>
          ))}
        </div>
      )}
    </>
  )
}
export function Viewer({
  ids,
  start,
  close,
}: {
  ids: string[]
  start: number
  close: () => void
}) {
  const ref = useRef<HTMLDialogElement>(null)
  const { index, move, gestures } = useSlides(ids.length, start)
  const { t, locale } = usePage()
  const id = ids[index]
  const asset = assets[id]
  const title =
    locale === 'en' && !id.startsWith('BL') ? asset.name : t(designKey(id))
  useEffect(() => {
    const node = ref.current!
    node.showModal()
    return () => {
      if (node.open) node.close()
    }
  }, [])
  return (
    <dialog
      className="viewer"
      aria-label={title}
      ref={ref}
      onClose={close}
      {...gestures}
    >
      <button
        type="button"
        aria-label={t('closeView')}
        onClick={() => ref.current?.close()}
      >
        <X />
      </button>
      <h3 aria-live="polite">
        {title} · {id}
      </h3>
      <SlideControls index={index} count={ids.length} move={move} />
      <Variants key={id} asset={{ ...asset, ratio: '3:4' }} />
      <Enquiry subject={title + ' ' + id} />
    </dialog>
  )
}
