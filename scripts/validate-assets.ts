import sharp from 'sharp'
import { assets, heroAsset, heroSources } from '../src/config/assets'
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
const heroes = (
  Object.keys(heroSources) as Array<keyof typeof heroSources>
).map(heroAsset)
if (heroes.some((asset) => !asset.id)) throw Error('Unknown hero source')
if (strict && !heroes.some((asset) => asset.status === 'ready' && asset.actual))
  throw Error('Release needs an approved hero')
