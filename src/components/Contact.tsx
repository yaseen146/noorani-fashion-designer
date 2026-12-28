import {
  ArrowUp,
  CalendarDays,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { social } from '@/config/business'
import { contactLinks } from '@/integrations/contact'
import { ButtonLink } from './ui'
export function Appointment() {
  const { t } = useTranslation()
  return (
    <ButtonLink
      href={contactLinks.whatsapp + '?text=' + encodeURIComponent(t('request'))}
    >
      <CalendarDays size={17} />
      {t('book')}
    </ButtonLink>
  )
}
export function WhatsAppButton() {
  return (
    <a
      className="floating round"
      href={contactLinks.whatsapp}
      aria-label="WhatsApp"
    >
      <MessageCircle />
    </a>
  )
}
export function MobileContactBar() {
  const { t } = useTranslation()
  return (
    <div className="contactbar">
      <a href={contactLinks.call}>
        <Phone />
        {t('call')}
      </a>
      <a href={contactLinks.whatsapp}>
        <MessageCircle />
        WhatsApp
      </a>
      {social.verifiedDirections ? (
        <a href={social.verifiedDirections}>
          <MapPin />
          {t('directions')}
        </a>
      ) : (
        <span aria-disabled="true" title={t('unavailable')}>
          <MapPin />
          {t('directions')}
          <span className="sr-only">{t('unavailable')}</span>
        </span>
      )}
    </div>
  )
}
export function BackToTop() {
  const { t } = useTranslation()
  return (
    <a href="#top" className="round back" aria-label={t('top')}>
      <ArrowUp size={19} />
    </a>
  )
}
