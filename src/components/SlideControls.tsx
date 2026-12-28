import { ArrowLeft, ArrowRight } from 'lucide-react'
import { useTranslation } from 'react-i18next'
export function SlideControls({
  index,
  count,
  move,
  review = false,
}: {
  index: number
  count: number
  move: (delta: number) => void
  review?: boolean
}) {
  const { t } = useTranslation()
  return (
    <div className="actions slideControls">
      {count > 1 && (
        <button
          type="button"
          aria-label={t(review ? 'prevReview' : 'previous')}
          onClick={() => move(-1)}
        >
          <ArrowLeft />
        </button>
      )}
      <span aria-live="polite" aria-atomic="true">
        {t('position', { number: index + 1, total: count })}
      </span>
      {count > 1 && (
        <button
          type="button"
          aria-label={t(review ? 'nextReview' : 'next')}
          onClick={() => move(1)}
        >
          <ArrowRight />
        </button>
      )}
    </div>
  )
}
