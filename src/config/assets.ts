import type { Asset, Ratio } from '../types/media'
import { outfits } from '../data/outfits'
import { services } from '../data/services'
export const heroSources = {
  'HERO-01': 'WE-02',
  'HERO-02': 'WE-03',
  'HERO-03': 'BL-02',
} as const
const groups = {
  ...outfits,
  SP: services.SP,
  HERO: Object.values(heroSources),
  BN: ['About', 'Contact', 'Appointment', 'Services'],
  PR: ['Consultation', 'Measurements', 'Stitching', 'Final fitting'],
}
const ratios: Record<string, Ratio> = {
  HERO: '4:5',
  BN: '16:9',
  PR: '4:3',
  SP: '4:3',
}
export const assets: Record<string, Asset> = {}
for (const [prefix, names] of Object.entries(groups)) {
  names.forEach((name, index) => {
    const id = prefix + '-' + String(index + 1).padStart(2, '0')
    assets[id] = {
      id,
      name,
      ratio: ratios[prefix] ?? '3:4',
      status: 'pending',
      actual: null,
      model: null,
      modelPairApproved: false,
    }
  })
}

// Each slot prefers its reviewed portrait crop, then its mapped outfit.
export function selectHero(registry = assets): Asset {
  for (const slot of Object.keys(heroSources) as (keyof typeof heroSources)[]) {
    for (const asset of [registry[slot], registry[heroSources[slot]]]) {
      if (asset?.status === 'ready' && asset.actual?.sources.length)
        return { ...asset, ratio: '4:5' }
    }
  }
  return {
    ...registry[heroSources['HERO-01']],
    status: 'pending',
    actual: null,
    model: null,
    modelPairApproved: false,
    ratio: '4:5',
  }
}
export function optionalPhoto(id: string) {
  return /^(HERO|PR)-/.test(id)
}
