import { designPreview } from '../config/preview'
import { social, previewLocation } from '../config/business'
import { business } from '../config/business'
export const contactLinks = {
  call: 'tel:' + business.phone,
  whatsapp: 'https://wa.me/' + business.phone.slice(1),
}

export const directions =
  social.verifiedDirections ??
  (designPreview ? previewLocation.directions : null)
export const mapEmbed =
  social.embed ?? (designPreview ? previewLocation.embed : null)
