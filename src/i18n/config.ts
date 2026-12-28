import { createInstance } from 'i18next'
import en from './locales/en.json' with { type: 'json' }
import hi from './locales/hi.json' with { type: 'json' }
import mr from './locales/mr.json' with { type: 'json' }
import type { Locale } from '../app/routes'
export const resources = { en, hi, mr }
export async function translations(lng: Locale) {
  const instance = createInstance()
  await instance.init({
    lng,
    resources,
    fallbackLng: 'en',
    defaultNS: 'common',
    ns: Object.keys(en),
    interpolation: { escapeValue: false },
  })
  return instance
}
