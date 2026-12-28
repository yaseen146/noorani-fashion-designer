import type { Asset } from '../types/media'
export function hasModelView(asset: Asset) {
  return (
    asset.status === 'ready' &&
    asset.modelPairApproved &&
    Boolean(asset.actual?.sources.length && asset.model?.sources.length)
  )
}
