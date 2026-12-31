import { it, expect } from 'vitest'
import { assets, selectHero, optionalPhoto } from '../../src/config/assets'
import { navigation } from '../../src/data/navigation'
import { locales, href } from '../../src/app/routes'
import config from '../../vercel.json'
it('prefers the first usable candidate, including standalone crops', () => {
  const registry = structuredClone(assets)
  const approve = (id: string) => {
    registry[id].status = 'ready'
    registry[id].actual = {
      altKey: 'custom',
      sources: [{ src: '/fixture', width: 300, height: 400 }],
    }
  }
  expect(selectHero(registry).status).toBe('pending')
  approve('BL-02')
  expect(selectHero(registry).id).toBe('BL-02')
  approve('HERO-02')
  expect(selectHero(registry)).toMatchObject({
    id: 'HERO-02',
    status: 'ready',
    ratio: '4:5',
  })
  approve('WE-02')
  expect(selectHero(registry).id).toBe('WE-02')
  approve('HERO-01')
  expect(selectHero(registry).id).toBe('HERO-01')
  expect(optionalPhoto('PR-01')).toBe(true)
  expect(optionalPhoto('BN-01')).toBe(false)
})
it('maps localized paths before static files and scoped errors', () => {
  function route(path: string) {
    for (const rule of config.routes) {
      if (rule.handle === 'filesystem' && path.startsWith('/assets/'))
        return [200, path]
      if (rule.src && rule.dest && new RegExp(rule.src).test(path))
        return [
          rule.status ?? 200,
          path.replace(new RegExp(rule.src), rule.dest),
        ]
    }
  }
  for (const locale of locales) {
    for (const page of navigation) {
      const path = href(locale, page).replace(/\/$/, '')
      for (const url of [path || '/', path + '/'])
        expect(route(url)).toEqual([200, path + '/index.html'])
    }
    const root = href(locale, 'home')
    expect(route(root + 'a/b')).toEqual([404, root + '404.html'])
  }
  expect(route('/assets/site.js')).toEqual([200, '/assets/site.js'])
})
