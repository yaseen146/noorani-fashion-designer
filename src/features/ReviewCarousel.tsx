import type { Review } from '@/data/content'
import { useSlides } from '@/hooks/useSlides'
import { usePage } from '@/hooks/usePage'
import { SlideControls } from '@/components/SlideControls'
import { social } from '@/config/business'
export function ReviewCarousel({ entries }: { entries: Review[] }) {
  const { index, move, gestures } = useSlides(entries.length)
  const { t, locale } = usePage()
  const review = entries[index]
  if (!review) return null
  const translation = review.translations?.[locale]
  return (
    <section
      className="review wrap"
      aria-label={t('reviews')}
      aria-roledescription={t('carousel')}
      tabIndex={0}
      {...gestures}
    >
      <blockquote key={index} aria-live="polite">
        <p lang={review.language}>{review.text}</p>
        {translation && review.language !== locale && (
          <p>
            <small>{t('translation')}</small>
            {translation}
          </p>
        )}
        <cite>{review.attribution}</cite>
      </blockquote>
      <SlideControls review index={index} count={entries.length} move={move} />
      {social.viewReviews && (
        <a target="_blank" rel="noopener noreferrer" href={social.viewReviews}>
          {t('readReviews')}
        </a>
      )}
      {social.writeReview && (
        <a target="_blank" rel="noopener noreferrer" href={social.writeReview}>
          {t('writeReview')}
        </a>
      )}
    </section>
  )
}
