import { categories, type Category } from './services'
import { assets } from '@/config/assets'
import { showPlaceholders } from '@/config/preview'
export const groups = Object.keys(categories) as Category[]
export const covers: Record<Category, string> = {
  BL: 'BL-02',
  ET: 'ET-03',
  WE: 'WE-02',
  OC: 'OC-01',
  KD: 'KD-01',
  SP: 'SP-05',
}
export const featured = ['BL-02', 'BL-03', 'ET-03', 'WE-02', 'WE-03', 'OC-01']
export const visible = (id: string) =>
  assets[id].status === 'ready' ||
  (showPlaceholders && assets[id].status === 'pending')
export const catalogue = Object.keys(assets).filter(
  (id) => groups.some((group) => id.startsWith(group + '-')) && visible(id),
)
export function designKey(id: string) {
  const [group, num] = id.split('-')
  const index = Number(num) - 1
  if (group === 'KD') return 'extra' + (index + 2)
  if (group === 'ET')
    return [
      'ET0',
      'ET1',
      'ET3',
      'ET2',
      'ET4',
      'extra0',
      'extra1',
      'ET6',
      'ET7',
    ][index]
  return group + index
}
