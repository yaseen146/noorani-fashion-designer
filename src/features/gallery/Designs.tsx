import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft, ArrowRight, X } from 'lucide-react'
import { featured, visible, designKey } from '@/data/catalogue'
import { assets } from '@/config/assets'
import { hasModelView } from '@/utils/media'
import { ResponsiveImage } from '@/components/Cards'
import { Enquiry } from '@/components/Editorial'
import { usePage } from '@/hooks/usePage'
import { href } from '@/app/routes'
export function Design({ id }: { id: string }) {
  const { t, locale } = usePage()
  const dialog = useRef<HTMLDialogElement>(null)
  const [viewing, setViewing] = useState(false)
  const [model, setModel] = useState(false)
  const asset = { ...assets[id], ratio: '3:4' as const }
  const title =
    locale === 'en' && !id.startsWith('BL') ? asset.name : t(designKey(id))
  return (
    <div className="design">
      <button
        className="view"
        type="button"
        aria-label={title + ' ' + id}
        onClick={() => {
          setViewing(true)
          dialog.current?.showModal()
        }}
      >
        <ResponsiveImage asset={asset} sizes="(min-width: 768px) 30vw, 100vw" />
      </button>
      <small>
        {t(id.split('-')[0])} · {id}
      </small>
      <h3>{title}</h3>
      <Enquiry subject={title + ' ' + id} />
      <dialog
        onClose={() => setViewing(false)}
        className="viewer"
        ref={dialog}
        aria-label={title}
      >
        <button
          type="button"
          aria-label={t('closeView')}
          onClick={() => dialog.current?.close()}
        >
          <X />
        </button>
        <h3>
          {title} · {id}
        </h3>
        {viewing && (
          <ResponsiveImage asset={asset} model={model} sizes="80vw" />
        )}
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
        <Enquiry subject={title + ' ' + id} />
      </dialog>
    </div>
  )
}
export function Featured() {
  const { t, locale, page } = usePage()
  const rail = useRef<HTMLDivElement>(null)
  const ids = featured.filter(visible)
  if (!ids.length) return null
  function step(direction: number) {
    const el = rail.current
    if (!el) return
    const stride =
      el.children[1] instanceof HTMLElement
        ? el.children[1].offsetLeft - (el.children[0] as HTMLElement).offsetLeft
        : el.clientWidth
    const end = el.scrollWidth - el.clientWidth
    el.scrollLeft =
      direction > 0 && el.scrollLeft >= end - 1
        ? 0
        : direction < 0 && el.scrollLeft <= 1
          ? end
          : el.scrollLeft + direction * stride
  }
  return (
    <section className="wrap blockSpace">
      <div className="row">
        <h2>{t('featured')}</h2>
        <div className="actions">
          <button aria-label={t('previous')} onClick={() => step(-1)}>
            <ArrowLeft />
          </button>
          <button aria-label={t('next')} onClick={() => step(1)}>
            <ArrowRight />
          </button>
        </div>
      </div>
      <div className="rail" ref={rail}>
        {ids.map((id) => (
          <Design key={id} id={id} />
        ))}
      </div>
      {page === 'home' && (
        <Link className="under" to={href(locale, 'gallery')}>
          {t('explore')}
        </Link>
      )}
    </section>
  )
}
