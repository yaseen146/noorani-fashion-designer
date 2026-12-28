import sharp from 'sharp'
import { readdir, mkdir } from 'node:fs/promises'
import { assets } from '../src/config/assets'
const folders: Record<string, string> = {
  BL: 'blouses',
  ET: 'ethnic-wear',
  WE: 'western-wear',
  OC: 'occasion-wear',
  KD: 'kids-wear',
  SP: 'specialised-tailoring',
  HERO: 'hero',
  BN: 'banners',
  PR: 'tailoring-process',
}
const files = await readdir('assets-original').catch(
  (error: NodeJS.ErrnoException) => {
    if (error.code === 'ENOENT') return []
    throw error
  },
)
for (const file of files) {
  const match = /^([A-Z]+-\d{2})_(actual|model)\.(jpg|jpeg|png)$/i.exec(file)
  if (!match || !assets[match[1]]) continue
  const [, id, variant] = match
  const directory = 'public/images/' + folders[id.split('-')[0]]
  await mkdir(directory, { recursive: true })
  const input = sharp('assets-original/' + file)
  const { width } = (await input.metadata()).autoOrient
  for (const size of new Set([480, 960, 1440].map((v) => Math.min(v, width)))) {
    const target = directory + '/' + id + '_' + variant + '_' + size + '.webp'
    const info = await input
      .clone()
      .rotate()
      .resize({ width: size, withoutEnlargement: true })
      .webp({ quality: 85 })
      .toFile(target)
    console.log(target, info.width, info.height)
  }
}
