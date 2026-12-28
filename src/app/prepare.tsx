import { resolveRoute } from './routes'
import { translations } from '../i18n/config'
import { LocaleProvider } from '../context/LocaleProvider'
import { business } from '../config/business'
import App from '../App'
export async function prepare(path: string) {
  const { locale, page } = resolveRoute(path)
  const instance = await translations(locale)
  const Gallery =
    page === 'gallery' ? (await import('../pages/Gallery')).default : undefined
  return {
    locale,
    page,
    title: instance.t(page + ':title') + ' | ' + business.name,
    description: instance.t(page + ':description'),
    content: (
      <LocaleProvider instance={instance}>
        <App Gallery={Gallery} />
      </LocaleProvider>
    ),
  }
}
