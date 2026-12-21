import { cp, mkdir, readFile, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { isAbsolute, join, relative, resolve, sep } from 'node:path'

const input = resolve(process.argv[2] ?? 'dist')
const target = resolve(process.argv[3] ?? join(tmpdir(), 'skale-vercel-release'))
const output = join(target, '.vercel', 'output')
const relativeOutput = relative(input, output)

if (!relativeOutput || (!relativeOutput.startsWith(`..${sep}`) && relativeOutput !== '..' && !isAbsolute(relativeOutput))) {
  throw new Error('Choose a separate output directory.')
}

const sitemap = await readFile(join(input, 'sitemap.xml'), 'utf8')
const paths = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => new URL(match[1]).pathname)
if (!paths.includes('/') || !paths.includes('/sr/')) throw new Error('Expected an indexable bilingual release.')
if (paths.some((path) => !/^\/(?:[a-z0-9-]+\/)*$/.test(path))) throw new Error('Unexpected sitemap route.')

const routes = paths.flatMap((path) => [
  ...(path === '/' ? [] : [{ src: `^${path.slice(0, -1)}$`, status: 308, headers: { Location: path } }]),
  { src: `^${path}index\\.html$`, status: 308, headers: { Location: path } },
  { src: `^${path}$`, dest: `${path}index.html` },
])

routes.push({ handle: 'filesystem' }, { src: '^/.*$', dest: '/404.html', status: 404 })
await mkdir(output, { recursive: true })
await cp(input, join(output, 'static'), { recursive: true, force: false, errorOnExist: true })
await writeFile(join(output, 'config.json'), JSON.stringify({ version: 3, routes }, null, 2), { flag: 'wx' })
console.log(`Prepared ${paths.length} indexable routes in ${output}.`)
