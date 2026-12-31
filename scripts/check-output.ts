import { readFile } from 'node:fs/promises'
import { locales, href } from '../src/app/routes'
import { navigation } from '../src/data/navigation'
if ((await readFile('dist/build-mode.txt', 'utf8')) !== 'production')
  throw Error('Preview builds cannot be released')
for (const locale of locales) {
  for (const page of [...navigation, 'missing'] as const) {
    const file =
      'dist' +
      (page === 'missing'
        ? href(locale, 'home') + '404.html'
        : href(locale, page).replace(/\/$/, '') + '/index.html')
    const html = await readFile(file, 'utf8')
    for (const marker of [
      'data-route="' + locale + '/' + page + '"',
      'lang="' + locale + '"',
      '<h1',
      '<nav',
      'property="og:title"',
      'name="robots" content="noindex',
    ]) {
      if (!html.includes(marker)) throw Error(file + ' missing ' + marker)
    }
    if (html.includes('data-placeholder'))
      throw Error(file + ' contains placeholders')
  }
}
if (!(await readFile('dist/robots.txt', 'utf8')).includes('Disallow: /'))
  throw Error('Unfinished builds must block crawling')
console.log('Checked 27 documents and indexing safeguards')
