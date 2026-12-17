import { mkdirSync, writeFileSync, readdirSync, readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { settings } from './src/config.mjs'
import { pages, languages } from './src/routes.mjs'
import { render } from './src/render.mjs'

export function compile(config) {
  const out = new Map()
  for (const { lang, id, path } of pages) out.set(path, render(config, lang, id))
  for (const lang of languages) out.set('/' + lang + '/404.html', render(config, lang, 'missing'))
  for (const name of readdirSync('public')) {
    if (/^[a-z-]+\.(js|css|woff2|svg|webp|txt)$/.test(name))
      out.set('/' + name, readFileSync('public/' + name))
  }
  out.set(
    '/robots.txt',
    'User-agent: *\nDisallow: ' +
      (config.test ? '/' : '') +
      '\nSitemap: ' +
      config.origin +
      '/sitemap.xml\n',
  )
  out.set(
    '/sitemap.xml',
    '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
      (config.test
        ? ''
        : pages.map(({ path }) => '<url><loc>' + config.origin + path + '</loc></url>').join('\n')) +
      '\n</urlset>',
  )
  return out
}
if (import.meta.main) {
  const out = compile(settings(process.env, process.argv.includes('--local-test')))
  for (const [path, contents] of out) {
    const file = join('dist', path, path.endsWith('/') ? 'index.html' : '')
    mkdirSync(dirname(file), { recursive: true })
    writeFileSync(file, contents)
  }
  console.log(pages.length + ' pages compiled into dist/')
}
