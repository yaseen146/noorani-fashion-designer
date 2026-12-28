import { showPlaceholders } from '../src/config/preview'
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { dirname } from 'node:path'
import { renderToString, renderToStaticMarkup } from 'react-dom/server'
import { StaticRouter } from 'react-router-dom'
import { prepare } from '../src/app/prepare'
import { locales, href } from '../src/app/routes'
import { navigation } from '../src/data/navigation'
const template = await readFile('dist/index.html', 'utf8')
if (!template.includes('<div id="root"></div>'))
  throw Error('Build the client before prerendering')
for (const language of locales) {
  for (const id of [...navigation, 'missing'] as const) {
    const path = href(language, id)
    const { locale, page, title, description, content } = await prepare(path)
    const body = renderToString(
      <StaticRouter location={path}>{content}</StaticRouter>,
    )
    const html = template
      .replace('lang="en"', 'lang="' + locale + '"')
      .replace(/<title>.*?<\/title>/, () =>
        renderToStaticMarkup(<title>{title}</title>),
      )
      .replace(/<meta name="description"[^>]*>/, () =>
        renderToStaticMarkup(<meta name="description" content={description} />),
      )
      .replace(
        '<div id="root"></div>',
        () =>
          '<div id="root" data-route="' +
          locale +
          '/' +
          page +
          '">' +
          body +
          '</div>',
      )
    if (!html.includes('name="robots" content="noindex'))
      throw Error('Missing noindex')
    if (!showPlaceholders && html.includes('data-placeholder'))
      throw Error('Unexpected placeholder')
    const file =
      page === 'missing'
        ? 'dist' + href(locale, 'home') + '404.html'
        : 'dist' + path.replace(/\/$/, '') + '/index.html'
    await mkdir(dirname(file), { recursive: true })
    await writeFile(file, html)
  }
}
console.log('Generated 24 content pages and 3 error documents')

await writeFile(
  'dist/build-mode.txt',
  showPlaceholders ? 'preview' : 'production',
)
