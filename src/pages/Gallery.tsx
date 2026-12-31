import { motion, AnimatePresence, useReducedMotion } from 'motion/react'
import { useState } from 'react'
import { Intro } from '@/components/Editorial'
import { usePage } from '@/hooks/usePage'
import { Featured, Design } from '@/features/gallery/Designs'
import { groups, catalogue } from '@/data/catalogue'
import { CategoryFilter, Feedback } from '@/components/ui'
export default function Gallery() {
  const { t } = usePage()
  const reduced = useReducedMotion()
  const [filter, setFilter] = useState('all')
  const ids = catalogue.filter(
    (id) => filter === 'all' || id.startsWith(filter + '-'),
  )
  return (
    <>
      <Intro />
      <Featured />
      <section className="wrap blockSpace">
        <h2 className="sr-only">{t('gallery')}</h2>
        <CategoryFilter
          label={t('gallery')}
          value={filter}
          onChange={setFilter}
          options={['all', ...groups].map((id) => ({ id, label: t(id) }))}
        />
        <p className="sr-only" aria-live="polite">
          {t(filter)} · {t('results', { count: ids.length })}
        </p>
        <div className="masonry">
          <AnimatePresence initial={false}>
            {ids.map((id) => (
              <motion.div
                className="cell"
                key={id}
                layout={!reduced}
                initial={reduced ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: reduced ? 0 : 0.22 }}
              >
                <Design id={id} ids={ids} />
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
        {!ids.length && <Feedback state="empty" />}
      </section>
    </>
  )
}
