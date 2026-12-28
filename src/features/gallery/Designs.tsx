import { useState, useRef } from 'react'
import { createPortal } from 'react-dom'
import { Link } from 'react-router-dom'
import { featured, visible, designKey } from '@/data/catalogue'
import { assets } from '@/config/assets'
import { ResponsiveImage } from '@/components/Cards'
import { SlideControls } from '@/components/SlideControls'
import { Enquiry } from '@/components/Editorial'
import { usePage } from '@/hooks/usePage'
import { useSlides } from '@/hooks/useSlides'
import { href } from '@/app/routes'
import { Viewer } from './Viewer'
export function Design({ id, ids }: { id: string; ids: string[] }) {
  const { t, locale } = usePage()
  const opener = useRef<HTMLButtonElement>(null)
  const [open, setOpen] = useState(false)
  const asset = { ...assets[id], ratio: '3:4' as const }
  const title =
    locale === 'en' && !id.startsWith('BL') ? asset.name : t(designKey(id))
  return (
    <div className="design">
      <button
        className="view"
        ref={opener}
        type="button"
        aria-haspopup="dialog"
        aria-label={title + ' ' + id}
        onClick={() => setOpen(true)}
      >
        <ResponsiveImage asset={asset} sizes="(min-width:768px) 30vw, 100vw" />
      </button>
      <small>
        {t(id.split('-')[0])} · {id}
      </small>
      <h3>{title}</h3>
      <Enquiry subject={title + ' ' + id} />
      {open &&
        createPortal(
          <Viewer
            ids={ids}
            start={ids.indexOf(id)}
            close={() => {
              setOpen(false)
              opener.current?.focus({ preventScroll: true })
            }}
          />,
          document.body,
        )}
    </div>
  )
}
export function Featured() {
  const { t, locale, page } = usePage()
  const ids = featured.filter(visible)
  const { index, move, gestures } = useSlides(ids.length)
  const region = useRef<HTMLElement>(null)
  if (!ids.length) return null
  return (
    <section
      className="wrap blockSpace featured"
      ref={region}
      tabIndex={0}
      aria-roledescription={t('carousel')}
      aria-label={t('featured')}
      {...gestures}
      onKeyDown={(e) => {
        if (
          (e.key === 'ArrowRight' || e.key === 'ArrowLeft') &&
          (e.target as HTMLElement).closest('.slide')
        )
          region.current?.focus({ preventScroll: true })
        gestures.onKeyDown(e)
      }}
    >
      <div className="row">
        <h2>{t('featured')}</h2>
        <SlideControls count={ids.length} index={index} move={move} />
      </div>
      <div className="stage">
        {ids.map((id, i) => {
          const offset = (i - index + ids.length) % ids.length
          const side =
            offset === 0
              ? 'active'
              : offset === 1
                ? 'next'
                : offset === ids.length - 1
                  ? 'previous'
                  : 'away'
          return (
            <div
              className={'slide ' + side}
              key={id}
              inert={side !== 'active'}
              role="group"
              aria-label={t('position', { number: i + 1, total: ids.length })}
            >
              <Design id={id} ids={ids} />
            </div>
          )
        })}
      </div>
      {page === 'home' && (
        <Link className="under" to={href(locale, 'gallery')}>
          {t('explore')}
        </Link>
      )}
    </section>
  )
}
