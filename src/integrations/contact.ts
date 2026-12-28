import { business } from '../config/business'
export const contactLinks = {
  call: 'tel:' + business.phone,
  whatsapp: 'https://wa.me/' + business.phone.slice(1),
}
