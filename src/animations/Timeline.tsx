import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
gsap.registerPlugin(ScrollTrigger, useGSAP)

export default function Timeline() {
  useGSAP(() => {
    const media = gsap.matchMedia()
    media.add('(min-width: 768px)', () => {
      const portrait = document.querySelector('.portrait')
      if (portrait)
        gsap.to(portrait, {
          yPercent: 3,
          ease: 'none',
          scrollTrigger: {
            trigger: '.hero',
            start: 'top top',
            end: 'bottom top',
            scrub: 0.5,
          },
        })
    })
    for (const section of document.querySelectorAll(
      'main .blockSpace h2, main .booking .wrap,main .tiles,main .steps',
    )) {
      const group = section.matches('.tiles,.steps')
      gsap.from(group ? Array.from(section.children) : section, {
        y: 18,
        opacity: 0.55,
        duration: 0.65,
        stagger: group ? 0.08 : 0,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
        scrollTrigger: { trigger: section, start: 'top 96%', once: true },
      })
    }
    return () => {
      media.revert()
    }
  }, [])
  return null
}
