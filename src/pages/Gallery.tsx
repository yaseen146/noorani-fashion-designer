import FoundationPage from './FoundationPage'
import { ImagePlaceholder } from '@/features/gallery/ImagePlaceholder'
import { assets } from '@/config/assets'
export default function Gallery() {
  return (
    <>
      <FoundationPage page="gallery" />
      {import.meta.env?.DEV && <ImagePlaceholder asset={assets['BL-02']} />}
    </>
  )
}
