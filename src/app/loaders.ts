import { lazy } from 'react'
export const loaders = {
  home: () => import('../pages/Home'),
  services: () => import('../pages/Services'),
  gallery: () => import('../pages/Gallery'),
  pricing: () => import('../pages/Pricing'),
  about: () => import('../pages/About'),
  contact: () => import('../pages/Contact'),
  faq: () => import('../pages/FAQ'),
  privacy: () => import('../pages/Privacy'),
  missing: () => import('../pages/NotFound'),
}
export const deferred = {
  home: lazy(loaders.home),
  services: lazy(loaders.services),
  gallery: lazy(loaders.gallery),
  pricing: lazy(loaders.pricing),
  about: lazy(loaders.about),
  contact: lazy(loaders.contact),
  faq: lazy(loaders.faq),
  privacy: lazy(loaders.privacy),
  missing: lazy(loaders.missing),
}
