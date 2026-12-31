import { resources, translations } from '../src/i18n/config'
import { navigation } from '../src/data/navigation'
import { services } from '../src/data/services'
import { assets } from '../src/config/assets'
import { locales } from '../src/app/routes'
import { faq } from '../src/data/content'
const keys = (obj: object) => Object.keys(obj).sort().join('|')
const slots = (text: string) =>
  text
    .match(/{{[^}]+}}/g)
    ?.sort()
    .join('|') ?? ''
function compare(
  base: Record<string, unknown>,
  target: Record<string, unknown>,
  path: string,
) {
  if (keys(base) !== keys(target)) throw Error('Key mismatch ' + path)
  for (const [key, val] of Object.entries(base)) {
    const other = target[key],
      name = path + '.' + key
    if (typeof val === 'string') {
      if (
        typeof other !== 'string' ||
        !other.trim() ||
        slots(val) !== slots(other)
      )
        throw Error(name)
    } else
      compare(
        val as Record<string, unknown>,
        other as Record<string, unknown>,
        name,
      )
  }
}
for (const locale of locales) {
  const resource = resources[locale]
  compare(resources.en, resource, locale)
  const i = await translations(locale)
  function check(key: string) {
    if (!i.exists(key, { fallbackLng: false }) || !i.t(key).trim())
      throw Error(locale + ' ' + key)
  }
  const titles = new Set<string>()
  for (const page of [...navigation, 'missing'] as const) {
    check(page + ':title')
    check(page + ':description')
    titles.add(resource[page].title)
  }
  if (titles.size !== navigation.length + 1)
    throw Error(locale + ' duplicate title')
  for (const [group, names] of Object.entries(services)) {
    check(group)
    names.forEach((_, index) => check(group + index))
  }
  for (const a of Object.values(assets)) {
    if (a.id.split('-')[0] in services) check('outfits:' + a.id)
    for (const v of [a.actual, a.model]) if (v) check(v.altKey)
  }
  for (const entry of faq.entries) {
    check(entry.translationKey + '.question')
    check(entry.translationKey + '.answer')
  }
  for (const count of [0, 1, 2])
    if (!i.t('results', { count }).includes(String(count)))
      throw Error(locale + ' plural')
}
console.log(
  'Locale keys, interpolation, titles, services, outfits and plurals checked',
)
