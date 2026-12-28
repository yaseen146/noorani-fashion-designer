import { showPlaceholders } from '@/config/preview'
import FoundationPage from './FoundationPage'
import { ImagePlaceholder } from '@/features/gallery/ImagePlaceholder'
import { assets } from '@/config/assets'
export default function Gallery() {
  return (
    <>
      <FoundationPage page="gallery" />
      {showPlaceholders && <ImagePlaceholder asset={assets['BL-02']} />}
    </>
  )
}
