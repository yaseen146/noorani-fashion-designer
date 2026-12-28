import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
gsap.registerPlugin(ScrollTrigger, useGSAP)
let played = false
export default function Timeline() {
  useGSAP(() => {
    const logo = document.querySelector('.logo')
    if (logo && !played) {
      played = true
      try {
        if (!sessionStorage.getItem('nf-intro')) {
          sessionStorage.setItem('nf-intro', '1')
          const emblem = document.createElement('img')
          emblem.alt = ''
          emblem.className = 'openingMark'
          emblem.src = '/svg/noorani-emblem-on-ivory.svg'
          logo.append(emblem)
          gsap
            .timeline({ onComplete: () => emblem.remove() })
            .fromTo(
              emblem,
              { scale: 0.82, opacity: 0 },
              { opacity: 1, scale: 1, duration: 0.42 },
            )
            .to(emblem, { opacity: 0, duration: 0.32 }, 0.47)
            .fromTo(
              '.logo picture',
              { opacity: 0.05, clipPath: 'inset(0 45%)' },
              {
                opacity: 1,
                clipPath: 'inset(0 0%)',
                duration: 0.55,
                clearProps: 'opacity,clipPath',
              },
              0.5,
            )
        }
      } catch {
        /* Keep the normal logo when storage is restricted. */
      }
    }
    const hero = document.querySelector('.hero')
    if (hero && window.scrollY < 60) {
      const timeline = gsap.timeline({
        defaults: { ease: 'power2.out', duration: 0.7 },
      })
      timeline.from(hero.querySelectorAll('h1 span,h1 em,p,.actions'), {
        y: 16,
        opacity: 0.42,
        stagger: 0.085,
        clearProps: 'transform,opacity',
      })
      const portrait = hero.querySelector('.portrait')
      if (portrait)
        timeline.from(
          portrait,
          { clipPath: 'inset(5% 0 5% 0)', clearProps: 'clipPath' },
          0,
        )
    }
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
      logo?.querySelector('.openingMark')?.remove()
    }
  }, [])
  return null
}
