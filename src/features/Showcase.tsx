import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import {
  Section,
  SectionHeading,
  CategoryFilter,
  Feedback,
  Button,
} from '@/components/ui'
import { OutfitCard, PricingCard, ServiceCard } from '@/components/Cards'
import { assets } from '@/config/assets'
export function Showcase() {
  const { t } = useTranslation()
  const [selected, setSelected] = useState('all')
  return (
    <Section data-placeholder="showcase">
      <SectionHeading>{t('services')}</SectionHeading>
      <CategoryFilter
        options={['all', 'BL', 'WE'].map((id) => ({ id, label: t(id) }))}
        value={selected}
        onChange={setSelected}
        label={t('services')}
      />
      <div className="samples">
        {['BL-02', 'WE-03']
          .filter((id) => selected === 'all' || id.startsWith(selected))
          .map((id) => (
            <OutfitCard key={id} asset={assets[id]} title={t(id.slice(0, 2))} />
          ))}
        <div>
          <ServiceCard title={t('services')} items={[t('BL'), t('WE')]} />
          <PricingCard title={t('pricing')} amount={null} />
          <Button variant="outline" onClick={() => setSelected('all')}>
            {t('all')}
          </Button>
        </div>
      </div>
      <details>
        <summary>{t('progress')}</summary>
        <Feedback state="loading" />
        <Feedback state="empty" />
        <Feedback state="error" />
      </details>
    </Section>
  )
}
