import type { Asset, Ratio } from '../types/media'
import { outfits } from '../data/outfits'
import { services } from '../data/services'
const groups = {
  ...outfits,
  SP: services.SP,
  HERO: ['WE-02', 'WE-03', 'BL-02'],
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
