import { mkdir, readdir, readFile, writeFile } from 'node:fs/promises'
import { posix, resolve } from 'node:path'
import { createServer } from 'vite'
import { releasePublicFiles } from '../src/publication.js'

const output = resolve(process.argv[2] ?? 'dist')
const template = await readFile(resolve(output, 'index.html'), 'utf8')
const escape = (s) => s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c])
const server = await createServer({ mode: 'production', appType: 'custom', server: { middlewareMode: true, hmr: false, watch: null } })

async function outputFiles(directory = '') {
  const entries = await readdir(resolve(output, directory), { withFileTypes: true })
  const results = await Promise.all(entries.map((entry) => {
    const path = posix.join(directory, entry.name)
    return entry.isDirectory() ? outputFiles(path) : path
  }))
  return results.flat()
}

function metadata(page, { languages, pageMetadata, pagePath, siteUrl }, reviewPortfolio, pageStructuredData) {
  const { lang, project, notFound } = page
  const { title, description, image } = pageMetadata(page)
  const canonical = siteUrl + pagePath(lang, project)
  const locale = lang === 'sr' ? 'sr_RS' : 'en_US'
  const imageUrl = siteUrl + image.path
  const meta = (attribute, name, content) => `<meta ${attribute}="${name}" content="${escape(String(content))}">`
  return [
    ...(lang === 'sr' ? ['inter', 'space-grotesk', 'jetbrains-mono'].map(font => `<link rel="preload" href="/fonts/${font}-sr.woff2" as="font" type="font/woff2" crossorigin>`) : []),
    `<title>${escape(title)}</title>`,
    meta('name', 'description', description),
    meta('name', 'robots', notFound || reviewPortfolio ? 'noindex, follow' : 'index, follow'),
    ...(!notFound ? [
      `<link rel="canonical" href="${canonical}">`,
      ...languages.map((alternate) => `<link rel="alternate" hreflang="${alternate}" href="${siteUrl + pagePath(alternate, project)}">`),
      `<link rel="alternate" hreflang="x-default" href="${siteUrl + pagePath('en', project)}">`,
      ...Object.entries({
        'og:site_name': 'SkaleDigitals', 'og:type': project ? 'article' : 'website', 'og:url': canonical,
        'og:title': title, 'og:description': description, 'og:locale': locale, 'og:locale:alternate': lang === 'sr' ? 'en_US' : 'sr_RS',
        'og:image': imageUrl, 'og:image:width': image.width, 'og:image:height': image.height, 'og:image:type': image.type, 'og:image:alt': image.alt,
      }).map(([name, content]) => meta('property', name, content)),
      ...Object.entries({
        'twitter:card': 'summary_large_image', 'twitter:title': title, 'twitter:description': description,
        'twitter:image': imageUrl, 'twitter:image:alt': image.alt,
      }).map(([name, content]) => meta('name', name, content)),
      ...(!reviewPortfolio ? [`<script type="application/ld+json">${JSON.stringify(pageStructuredData(page)).replace(/</g, '\\u003c')}</script>`] : []),
    ] : []),
  ].join('\n    ')
}

try {
  const { projects, reviewPortfolio } = await server.ssrLoadModule('/src/projects.js')
  const site = await server.ssrLoadModule('/src/site.js')
  const { pageStructuredData } = await server.ssrLoadModule('/src/structured-data.js')
  const { languages, pagePath, siteUrl } = site
  const pages = languages.flatMap((lang) => [{ lang }, ...projects.map((project) => ({ lang, project }))])
  const { renderPage } = await server.ssrLoadModule('/src/entry-server.jsx')
  for (const page of [...pages, { lang: 'en', notFound: true }]) {
    const path = pagePath(page.lang, page.project)
    const file = page.notFound ? resolve(output, '404.html') : resolve(output, `.${path}index.html`)
    const key = page.notFound ? '404' : path
    const html = template
      .replace('<html lang="en">', `<html lang="${page.lang === 'sr' ? 'sr-Latn' : 'en'}">`)
      .replace(/<!-- page metadata -->[\s\S]*?<!-- end page metadata -->/, () => metadata(page, site, reviewPortfolio, pageStructuredData))
      .replace('<div id="root"></div>', () => `<div id="root" data-page="${key}">${renderPage(page)}</div>`)
    await mkdir(page.notFound ? output : resolve(output, `.${path}`), { recursive: true })
    await writeFile(file, html)
  }
  const sitemap = (reviewPortfolio ? [] : pages).map(({ lang, project }) => `  <url><loc>${siteUrl + pagePath(lang, project)}</loc></url>`).join('\n')
  await writeFile(resolve(output, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${sitemap}\n</urlset>\n`)
  await writeFile(resolve(output, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${siteUrl}/sitemap.xml\n`)
  await writeFile(resolve(output, '.nojekyll'), '')
  if (!reviewPortfolio) {
    const expected = new Set([
      ...releasePublicFiles, '404.html', 'sitemap.xml', 'robots.txt', '.nojekyll',
      ...pages.map(({ lang, project }) => `${pagePath(lang, project).slice(1)}index.html`),
    ])
    const files = await outputFiles()
    const unexpected = files.filter((file) => !expected.has(file) && !/^assets\/index-[\w-]+\.(js|css)$/.test(file))
    const missing = [...expected].filter((file) => !files.includes(file))
    if (unexpected.length || missing.length) throw new Error(`Release file verification failed. Unexpected: ${unexpected.join(', ')}. Missing: ${missing.join(', ')}.`)
  }
  console.log(`Generated ${pages.length} localized pages and a 404 page.`)
} finally {
  await server.close()
}
