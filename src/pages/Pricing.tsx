import { pricing } from '@/data/content'
import { groups } from '@/data/catalogue'
import { services, type Category } from '@/data/services'
import { Booking, Intro, Enquiry } from '@/components/Editorial'
import { usePage } from '@/hooks/usePage'
function PricingCard({ group }: { group: Category }) {
  const { t, locale } = usePage()
  const amount = pricing[group]
  return (
    <details>
      <summary>
        <span>{t(group)}</span>
        <small>
          {amount === null
            ? t('quote')
            : t('from') +
              ' ' +
              new Intl.NumberFormat(locale + '-IN', {
                style: 'currency',
                currency: 'INR',
              }).format(amount)}
        </small>
      </summary>
      {services[group].map((service, i) => (
        <div className="row" key={service}>
          <span>{t(group + i)}</span>
          <Enquiry subject={t(group + i)} quote />
        </div>
      ))}
    </details>
  )
}
export default function Pricing() {
  const { t } = usePage()
  return (
    <>
      <Intro />
      <div className="wrap reading prices">
        {groups.map((group) => (
          <PricingCard key={group} group={group} />
        ))}
        <p>{t('terms')}</p>
      </div>
      <Booking />
    </>
  )
}
