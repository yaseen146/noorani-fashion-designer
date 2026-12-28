import { readFile, readdir } from 'node:fs/promises'
if ((await readFile('dist/build-mode.txt', 'utf8')) !== 'production')
  throw Error('Preview builds cannot be released')
for (const file of await readdir('dist', { recursive: true })) {
  if (
    file.endsWith('.html') &&
    (await readFile('dist/' + file, 'utf8')).includes('data-placeholder')
  )
    throw Error(file)
}
