import { useEffect, useState, type FormEvent } from 'react'
import { Phone, MessageCircle } from 'lucide-react'
import { Intro, LocationBlock } from '@/components/Editorial'
import { usePage } from '@/hooks/usePage'
import { services } from '@/data/services'
import { groups } from '@/data/catalogue'
import { contactLinks } from '@/integrations/contact'
import { requestUrl, shopTime, validVisit } from '@/utils/appointments'
function AppointmentForm({ today }: { today?: string }) {
  const { t } = usePage()
  const [requested, setRequested] = useState(false)
  const [invalid, setInvalid] = useState('')
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const value = (key: string) => String(data.get(key) ?? '').trim()
    const name = value('name'),
      needs = value('needs'),
      service = value('service'),
      date = value('date')
    const field = !name
      ? 'name'
      : !service
        ? 'service'
        : !validVisit(date, shopTime(new Date()).date) ||
            event.currentTarget.querySelector<HTMLInputElement>('[name=date]')
              ?.validity.badInput
          ? 'date'
          : !needs
            ? 'needs'
            : ''
    setInvalid(field)
    if (field) {
      event.currentTarget
        .querySelector<HTMLElement>('[name=' + field + ']')
        ?.focus()
      return
    }
    setRequested(true)
    window.open(
      requestUrl(t('request'), [
        [t('name'), name],
        [t('service'), t(service)],
        [t('date'), date],
        [t('needs'), needs],
      ]),
      '_blank',
      'noopener,noreferrer',
    )
  }
  return (
    <form
      className="wrap reading"
      noValidate
      onSubmit={submit}
      onInput={() => {
        setInvalid('')
        setRequested(false)
      }}
      autoComplete="off"
    >
      <h2>{t('book')}</h2>
      <p>{t('notice')}</p>
      <fieldset disabled={!today} className="fields">
        <label>
          {t('name')}
          <input
            required
            maxLength={90}
            name="name"
            aria-invalid={invalid === 'name'}
            aria-describedby={invalid === 'name' ? 'form-error' : undefined}
          />
        </label>
        <label>
          {t('service')}
          <select
            name="service"
            aria-invalid={invalid === 'service'}
            aria-describedby={invalid === 'service' ? 'form-error' : undefined}
            required
            defaultValue=""
          >
            <option value="" disabled>
              —
            </option>
            {groups.map((group) => (
              <optgroup key={group} label={t(group)}>
                {services[group].map((item, i) => (
                  <option key={item} value={group + i}>
                    {t(group + i)}
                  </option>
                ))}
              </optgroup>
            ))}
          </select>
        </label>
        <label>
          {t('date')}
          <input
            name="date"
            aria-invalid={invalid === 'date'}
            aria-describedby={invalid === 'date' ? 'form-error' : undefined}
            type="date"
            min={today}
          />
        </label>
        <label>
          {t('needs')}
          <textarea
            required
            rows={4}
            name="needs"
            aria-invalid={invalid === 'needs'}
            aria-describedby={invalid === 'needs' ? 'form-error' : undefined}
            maxLength={600}
          />
        </label>
      </fieldset>
      {invalid && (
        <p id="form-error" role="alert">
          {t('invalid')}
        </p>
      )}
      <button disabled={!today} type="submit" className="btn primary">
        {t('whatsapp')}
      </button>
      {requested && <p role="status">{t('handoff')}</p>}
    </form>
  )
}
export default function Contact() {
  const { t } = usePage()
  const [clock, setClock] = useState<ReturnType<typeof shopTime>>()
  useEffect(() => {
    const update = () => setClock(shopTime(new Date()))
    update()
    const timer = setInterval(update, 15000)
    return () => clearInterval(timer)
  }, [])
  return (
    <>
      <Intro banner="BN-02" />
      <div className="wrap channels">
        <a href={contactLinks.call}>
          <Phone />
          {t('call')}
        </a>
        <a href={contactLinks.whatsapp}>
          <MessageCircle />
          WhatsApp
        </a>
      </div>
      <LocationBlock />
      <div className="center wash status">
        <strong role="status">
          {clock ? t(clock.open ? 'openNow' : 'closedNow') : t('loading')}
        </strong>
        <p>{t('regular')}</p>
      </div>
      <AppointmentForm today={clock?.date} />
    </>
  )
}
