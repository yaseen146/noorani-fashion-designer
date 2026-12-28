export const categories = {
  BL: 'Blouse Stitching',
  ET: 'Traditional & Ethnic Wear',
  WE: 'Western & Indo-Western Wear',
  OC: 'Bridal & Occasion Wear',
  KD: "Kids' Wear",
  SP: 'Specialised Tailoring Services',
} as const
export type Category = keyof typeof categories
export const services = {
  BL: [
    'Regular Blouses',
    'Designer Blouses',
    'Bridal Blouses',
    'Padded Blouses',
  ],
  ET: [
    'Salwar Suits',
    'Punjabi Dresses',
    'Kurtis',
    'Anarkali Dresses',
    'Lehenga Choli',
    'Sharara & Gharara',
    'Palazzo Suits',
    'Patiala Suits',
  ],
  WE: [
    'Western Dresses',
    'Indo-Western Outfits',
    'Gowns',
    'Tops',
    'Skirts',
    'Trousers & Pants',
    'Co-ord Sets',
    'Jumpsuits',
  ],
  OC: ['Bridal Wear', 'Wedding Outfits', 'Party Wear', 'Festive Wear'],
  KD: ["Kids' Wear"],
  SP: [
    'Customised Stitching',
    'Alterations & Fitting',
    'Design Consultation',
    'Saree Fall & Pico',
    'Embroidery & Handwork',
  ],
} as const satisfies Record<Category, readonly string[]>
