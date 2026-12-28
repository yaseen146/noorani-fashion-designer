import { resolveRoute } from './routes'
import { translations } from '../i18n/config'

import { business } from '../config/business'
import App from '../App'
export async function prepare(path: string) {
  const { locale, page } = resolveRoute(path)
  const [en, hi, mr] = await Promise.all([
    translations('en'),
    translations('hi'),
    translations('mr'),
  ])
  const instances = { en, hi, mr }
  const instance = instances[locale]
  const Gallery =
    page === 'gallery' ? (await import('../pages/Gallery')).default : undefined
  return {
    locale,
    page,
    title: instance.t(page + ':title') + ' | ' + business.name,
    description: instance.t(page + ':description'),
    content: <App instances={instances} Gallery={Gallery} />,
  }
}
