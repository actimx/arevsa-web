// Toma el cotizador de arevsa-shop en el commit fijado en shop.lock.json.
// Los archivos generados no se versionan: la única fuente de precios es arevsa-shop.
import { execFileSync } from 'node:child_process'
import { mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

const root = fileURLToPath(new URL('..', import.meta.url))
const { repo, commit } = JSON.parse(readFileSync(root + 'shop.lock.json', 'utf8'))
if (!/^[0-9a-f]{40}$/.test(commit)) throw new Error('shop.lock.json necesita un SHA completo')

let dir = process.env.AREVSA_SHOP_DIR
const git = (...args) => execFileSync('git', ['-C', dir, ...args], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] })
if (!dir) {
  dir = root + '.shop'
  rmSync(dir, { recursive: true, force: true })
  mkdirSync(dir)
  git('init', '-q')
  try {
    git('fetch', '-q', '--depth=1', process.env.AREVSA_SHOP_URL || `https://github.com/${repo}.git`, commit)
  } catch (e) {
    throw new Error(`No se pudo leer ${repo}@${commit}. Se necesita acceso de lectura (ver docs/INTEGRACION_COTIZADOR.md).\n${e.stderr}`)
  }
}
const read = path => git('show', `${commit}:${path}`)

const main = read('public/index.html').match(/<main>([\s\S]*)<\/main>/)?.[1]
if (!main) throw new Error('El cotizador cambió: no se encontró <main>')
for (const id of ['group', 'item', 'qty', 'count', 'zone', 'note', 'tag', 'title', 'price', 'unit', 'detail', 'wa'])
  if (!main.includes(`id="${id}"`)) throw new Error(`El cotizador cambió: falta #${id}`)

mkdirSync(root + 'public/cotizador', { recursive: true })
mkdirSync(root + '.shop', { recursive: true })
writeFileSync(root + '.shop/quoter.html', main.trim() + '\n')
for (const f of ['catalog.js', 'shop.js']) writeFileSync(root + 'public/cotizador/' + f, read('public/' + f))
console.log(`Cotizador ${repo}@${commit.slice(0, 7)} listo`)
