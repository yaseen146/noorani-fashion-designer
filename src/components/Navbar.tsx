import { useRef, useEffect } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { Globe, ChevronDown, Menu, X } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { href, resolveRoute, type Locale } from '@/app/routes'
import { navigation } from '@/data/navigation'
import { business } from '@/config/business'
import { Appointment } from './Contact'
export function LanguageSwitcher() {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const { pathname, search, hash } = useLocation()
  const { locale, page } = resolveRoute(pathname)
  return (
    <label className="language">
      <Globe size={16} />
      <select
        aria-label={t('language')}
        value={locale}
        onChange={(event) =>
          navigate(href(event.target.value as Locale, page) + search + hash)
        }
      >
        <option lang="en" value="en">
          English
        </option>
        <option lang="hi" value="hi">
          हिन्दी
        </option>
        <option lang="mr" value="mr">
          मराठी
        </option>
      </select>
      <ChevronDown size={14} />
    </label>
  )
}
export function Navigation({ close }: { close?: () => void }) {
  const { t } = useTranslation()
  const { locale, page } = resolveRoute(useLocation().pathname)
  return (
    <nav aria-label={t('nav')}>
      {navigation
        .filter((id) => id !== 'privacy')
        .map((id) => (
          <Link
            key={id}
            aria-current={id === page ? 'page' : undefined}
            onClick={close}
            to={href(locale, id)}
          >
            {t(id)}
          </Link>
        ))}
    </nav>
  )
}
export function Navbar({ compact }: { compact: boolean }) {
  const { t } = useTranslation()
  const location = useLocation()
  const { locale } = resolveRoute(location.pathname)
  const dialog = useRef<HTMLDialogElement>(null)
  const trigger = useRef<HTMLButtonElement>(null)
  function close() {
    dialog.current?.close?.()
  }
  useEffect(() => {
    close()
  }, [location.key])
  useEffect(() => {
    const wide = window.matchMedia?.('(min-width: 64rem)')
    wide?.addEventListener('change', close)
    return () => wide?.removeEventListener('change', close)
  }, [])
  return (
    <header className={compact ? 'compact' : ''}>
      <div className="mast wrap">
        <button
          type="button"
          ref={trigger}
          aria-label={t('open')}
          aria-haspopup="dialog"
          aria-controls="mobile-menu"
          className="menuToggle"
          onClick={() => dialog.current?.showModal()}
        >
          <Menu />
        </button>
        <LanguageSwitcher />
        <Link className="logo" to={href(locale, 'home')}>
          <picture>
            <source
              media="(max-width: 63.999rem)"
              srcSet="/svg/noorani-wordmark-on-ivory.svg"
            />
            <img
              alt={business.name}
              src="/svg/noorani-horizontal-on-ivory.svg"
            />
          </picture>
        </Link>
        <Appointment />
      </div>
      <Navigation />
      <dialog
        ref={dialog}
        id="mobile-menu"
        aria-label={t('nav')}
        onClose={() => trigger.current?.focus()}
      >
        <div className="drawerTop">
          <button type="button" aria-label={t('close')} onClick={close}>
            <X />
          </button>
          <LanguageSwitcher />
        </div>
        <Navigation close={close} />
        <Appointment />
      </dialog>
    </header>
  )
}
