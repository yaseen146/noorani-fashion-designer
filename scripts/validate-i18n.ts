import { resources } from '../src/i18n/config'
import { navigation } from '../src/data/navigation'
for (const [locale, resource] of Object.entries(resources)) {
  for (const namespace of ['common', ...navigation, 'missing'] as const) {
    const values: Record<string, string> = resource[namespace]
    for (const key of Object.keys(resources.en[namespace])) {
      if (!values?.[key]?.trim())
        throw Error([locale, namespace, key].join('.'))
    }
  }
}
console.log('Foundation translations complete')
