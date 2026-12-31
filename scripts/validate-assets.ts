import { business, social, approvals } from '../src/config/business'
import { pricing, faq, reviews } from '../src/data/content'
import { approvedOrigin } from '../src/app/seo'
import { featured, covers } from '../src/data/catalogue'
import sharp from 'sharp'
import {
  assets,
  selectHero,
  optionalPhoto,
  heroSources,
} from '../src/config/assets'
import { hasModelView } from '../src/utils/media'
const strict = process.argv.includes('--release')
const ready = Object.values(assets).filter((a) => a.status === 'ready')
for (const [id, asset] of Object.entries(assets)) {
  if (asset.id !== id || !/^([A-Z]+)-\d{2}$/.test(id)) throw Error(id)
  if (asset.status === 'ready' && !asset.actual)
    throw Error(id + ' missing primary image')
  if ((asset.modelPairApproved || asset.model) && !hasModelView(asset))
    throw Error(id + ' unverified pair')
  for (const variant of [asset.actual, asset.model]) {
    if (!variant) continue
    if (!variant.altKey || !variant.sources.length)
      throw Error(id + ' missing metadata')
    for (const source of variant.sources) {
      if (
        !source.src.startsWith('/images/') ||
        source.src.includes('..') ||
        !source.src.includes('/' + id + '_')
      )
        throw Error(source.src)
      const meta = await sharp('public' + source.src).metadata()
      if (meta.width !== source.width || meta.height !== source.height)
        throw Error(source.src)
    }
  }
}
console.log(
  ready.length +
    ' ready of ' +
    Object.keys(assets).length +
    ' registered assets',
)
for (const [slot, id] of Object.entries(heroSources))
  if (!assets[slot] || !assets[id]) throw Error('Unknown hero source')
if (strict) {
  const blockers: string[] = []
  const required = new Set([
    ...featured,
    ...Object.values(covers),
    ...Object.keys(assets).filter((id) => /^BN-/.test(id)),
  ])
  if (selectHero().status !== 'ready') blockers.push('Approved hero photo')
  const missing = [...required].filter((id) => assets[id].status !== 'ready')
  if (missing.length) blockers.push('Required photos ' + missing.join(', '))
  if (
    Object.values(assets).some(
      (a) => a.status === 'pending' && !optionalPhoto(a.id),
    )
  )
    blockers.push('Unresolved portfolio assets')
  if (!approvedOrigin()) blockers.push('Production origin')
  if (!business.ownerSpellingVerified) blockers.push('Founder spelling')
  if (
    Object.values(pricing).some(
      (n) => n === null || !Number.isFinite(n) || n <= 0,
    )
  )
    blockers.push('Starting prices')
  if (faq.status !== 'approved' || !faq.entries.length)
    blockers.push('Approved FAQ')
  if (reviews.status !== 'approved' || !reviews.entries.length)
    blockers.push('Approved reviews')
  for (const [key, ok] of Object.entries(approvals)) if (!ok) blockers.push(key)
  for (const url of [
    'verifiedDirections',
    'embed',
    'viewReviews',
    'writeReview',
  ] as const)
    if (!social[url]) blockers.push(url)
  if (blockers.length) throw Error('Release blocked — ' + blockers.join(' / '))
}
