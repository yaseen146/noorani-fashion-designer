import { useState } from 'react'
import { Intro } from '@/components/Editorial'
import { usePage } from '@/hooks/usePage'
import { Featured, Design } from '@/features/gallery/Designs'
import { groups, catalogue } from '@/data/catalogue'
import { CategoryFilter, Feedback } from '@/components/ui'
export default function Gallery() {
  const { t } = usePage()
  const [filter, setFilter] = useState('all')
  const ids = catalogue.filter(
    (id) => filter === 'all' || id.startsWith(filter + '-'),
  )
  return (
    <>
      <Intro />
      <Featured />
      <section className="wrap blockSpace">
        <CategoryFilter
          label={t('gallery')}
          value={filter}
          onChange={setFilter}
          options={['all', ...groups].map((id) => ({ id, label: t(id) }))}
        />
        {ids.length ? (
          <div className="masonry">
            {ids.map((id) => (
              <Design key={id} id={id} />
            ))}
          </div>
        ) : (
          <Feedback state="empty" />
        )}
      </section>
    </>
  )
}
