// Requiere `npm run build`. No envía mensajes: solo lee los enlaces generados.
import assert from 'node:assert/strict'
import { existsSync, readFileSync, readdirSync } from 'node:fs'
import { after, before, test } from 'node:test'
import { mkdtempSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { pathToFileURL } from 'node:url'
import { chromium } from 'playwright'
import { dist, serve } from './server.mjs'

const pages = ['/', '/minisplits/', '/electricidad/', '/boilers/', '/electrodomesticos/', '/cotizar/', '/negocios/', '/nosotros/', '/contacto/', '/privacidad/', '/terminos/']
const widths = [360, 390, 430, 768, 1366, 1920]
const html = path => readFileSync(join(dist, path, 'index.html'), 'utf8')
let server, browser, original

before(async () => {
  server = await serve()
  browser = await chromium.launch()
  // Cotizador original, tal como está en el commit fijado, para comparar.
  const dir = mkdtempSync(join(tmpdir(), 'shop-'))
  writeFileSync(join(dir, 'index.html'), `<meta charset="utf-8">${readFileSync('.shop/quoter.html', 'utf8')}<script src="catalog.js"></script><script src="shop.js"></script>`)
  for (const f of ['catalog.js', 'shop.js']) writeFileSync(join(dir, f), readFileSync(join('public/cotizador', f)))
  original = pathToFileURL(join(dir, 'index.html')).href
})
after(async () => { await browser?.close(); server?.close() })

async function open(path, options = {}) {
  const context = await browser.newContext(options)
  if (!options.consent) await context.addInitScript(() => localStorage.setItem('arevsa-consent', '2026-12'))
  const page = await context.newPage()
  page.errors = []
  page.external = []
  await context.route(/^https?:\/\/(?!127\.0\.0\.1)/, route => {
    page.external.push(route.request().url())
    route.fulfill({ status: 200, body: '', contentType: 'text/css' })
  })
  page.on('pageerror', e => page.errors.push(e.message))
  page.on('console', m => m.type() === 'error' && page.errors.push(m.text()))
  await page.goto(path.startsWith('file:') ? path : server.url + path)
  return page
}
const read = page => page.evaluate(() => ({
  ...Object.fromEntries(['tag', 'title', 'price', 'unit', 'detail'].map(id => [id, document.getElementById(id).textContent])),
  message: new URL(document.getElementById('wa').href).searchParams.get('text').split('\n').slice(1).join('\n'),
  phone: new URL(document.getElementById('wa').href).pathname,
}))
const greeting = page => page.evaluate(() => new URL(document.getElementById('wa').href).searchParams.get('text').split('\n')[0])

test('los 58 SKU coinciden con el cotizador original', async () => {
  const a = await open(original), b = await open('/cotizar/')
  const skus = await a.evaluate('catalog.map(r => r.sku)')
  assert.equal(new Set(skus).size, 58)
  for (const sku of skus) {
    await a.goto(`${original}?s=${sku}`)
    await b.goto(`${server.url}/cotizar/?s=${sku}`)
    assert.deepEqual(await read(b), await read(a), `SKU ${sku}`)
  }
  assert.deepEqual(b.errors, [])
})

test('descuento por dos equipos de 1 t, sin duplicarse', async () => {
  const page = await open('/?s=201')
  await page.selectOption('#count', '2')
  assert.equal(await page.textContent('#price'), '$1,600 MXN')
  await page.goto(server.url + '/cotizar/?s=205')
  assert.equal(await page.textContent('#price'), '$1,600 MXN')
})

test('SKU inicial, origen y campaña por página', async () => {
  for (const [path, sku, origin] of [
    ['/', 201, 'la página principal'], ['/minisplits/', 201, 'la página de minisplits'],
    ['/boilers/', 100, 'la página de boilers'], ['/electricidad/', 500, 'la página de electricidad'],
    ['/electrodomesticos/', 600, 'la página de electrodomésticos'], ['/cotizar/', 201, 'el cotizador en línea'],
  ]) {
    const page = await open(path)
    assert.match(await page.textContent('#tag'), new RegExp(String(sku)), path)
    assert.equal(await greeting(page), `Hola AREVSA, vengo ${`de ${origin}`.replace(/^de el /, 'del ')}.`)
    assert.deepEqual(page.errors, [], path)
  }
  const page = await open('/boilers/?utm_campaign=verano<script>')
  assert.equal(await greeting(page), 'Hola AREVSA, vengo de la página de boilers (campaña veranoscript).')
})

test('parámetros inválidos no cambian precios ni número', async () => {
  const page = await open('/cotizar/?s=999&price=1&phone=123&whatsapp=123')
  const got = await read(page)
  assert.match(got.tag, /201/)
  assert.equal(got.price, '$850 MXN')
  assert.equal(got.phone, '/528130777662')
})

test('copiar enlace: solo SKU y UTM', async () => {
  const page = await open('/cotizar/?s=300&utm_source=wa&tel=8100000000')
  await page.context().grantPermissions(['clipboard-read', 'clipboard-write'])
  await page.fill('#zone', 'Guadalupe, El Quetzal')
  await page.fill('#note', 'mi teléfono')
  const events = page.evaluate(() => new Promise(r => addEventListener('arevsa:track', e => r(e.detail), { once: true })))
  await page.click('#copy-link')
  assert.equal(await page.evaluate(() => navigator.clipboard.readText()), 'https://arevsa.com/cotizar/?utm_source=wa&s=300')
  assert.deepEqual(await events, { event: 'copy_quote_link', page: '/cotizar/', sku: 300 })
})

test('tienda deshabilitada y sin rastreadores', async () => {
  for (const path of pages) {
    assert.doesNotMatch(html(path), /shop\.arevsa\.com|carrito/i, path)
    const page = await open(path)
    assert.ok(page.external.every(u => /fonts\.(googleapis|gstatic)\.com/.test(u)), page.external.join())
  }
})

test('servicios en borrador no se publican', () => {
  for (const slug of ['plomeria', 'paneles-solares', 'camaras', 'domotica', 'tablaroca', 'blog'])
    assert.ok(!existsSync(join(dist, slug)), slug)
})

test('SEO: metadatos únicos, canonical y sitemap', () => {
  const seen = new Set()
  const sitemap = readFileSync(join(dist, 'sitemap.xml'), 'utf8')
  for (const path of pages) {
    const doc = html(path)
    const title = doc.match(/<title>(.*?)<\/title>/)[1]
    const description = doc.match(/name="description" content="(.*?)"/)[1]
    assert.ok(!seen.has(title) && !seen.has(description), path)
    seen.add(title).add(description)
    assert.match(doc, new RegExp(`rel="canonical" href="https://arevsa.com${path}"`))
    for (const tag of ['og:title', 'og:image', 'twitter:card']) assert.ok(doc.includes(tag), tag)
    JSON.parse(doc.match(/<script type="application\/ld\+json">(.*?)<\/script>/s)[1])
    assert.ok(sitemap.includes(`<loc>https://arevsa.com${path}</loc>`), path)
  }
  assert.equal(readFileSync(join(dist, 'CNAME'), 'utf8').trim(), 'arevsa.com')
  assert.ok(existsSync(join(dist, 'robots.txt')) && existsSync(join(dist, '404.html')))
})

test('sin enlaces, anclas ni imágenes rotas', async () => {
  for (const path of pages) {
    const page = await open(path)
    const refs = await page.$$eval('a[href], img[src], script[src], link[href]', els => els.map(e => e.getAttribute('href') ?? e.getAttribute('src')))
    for (const ref of refs.filter(r => r.startsWith('/') || r.startsWith('#'))) {
      const url = new URL(ref, server.url + path)
      const res = await fetch(url)
      assert.equal(res.status, 200, `${path} -> ${ref}`)
      if (url.hash) assert.ok((await res.text()).includes(`id="${url.hash.slice(1)}"`), `${path} -> ${ref}`)
    }
    for (const img of await page.$$('img')) {
      await img.scrollIntoViewIfNeeded()
      await img.evaluate(i => i.decode())
      assert.notEqual(await img.getAttribute('alt'), null)
    }
    assert.deepEqual(page.errors, [], path)
  }
  assert.ok(readdirSync(dist).length)
})

test('anclas históricas y campaña', async () => {
  const page = await open('/?utm_source=meta#paquetes')
  await page.waitForURL('**/minisplits/?utm_source=meta#paquetes')
  for (const id of ['servicios', 'paquetes', 'cobertura']) {
    await page.goto(server.url + '/?utm_source=meta')
    assert.ok(await page.$('#' + id), id)
  }
  assert.match(await page.getAttribute('.top a[href*="cotizar"]', 'href'), /utm_source=meta/)
})

test('sin desbordamiento horizontal y menú móvil', async () => {
  for (const width of widths) {
    for (const path of pages) {
      const page = await open(path, { viewport: { width, height: 800 } })
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), `${path} ${width}`)
      await page.context().close()
    }
  }
  const page = await open('/', { viewport: { width: 360, height: 800 } })
  await page.click('.menu summary')
  await page.click('.menu a[href="/boilers/"]')
  await page.waitForURL('**/boilers/')
})

test('aviso de cookies: aparece, se acepta y no vuelve', async () => {
  for (const width of widths) {
    const page = await open('/', { consent: true, viewport: { width, height: 700 } })
    assert.ok(await page.isVisible('#consent'), String(width))
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth))
    await page.click('#consent-accept')
    assert.ok(await page.isHidden('#consent'))
    await page.reload()
    assert.ok(await page.isHidden('#consent'))
    await page.context().close()
  }
  const legal = await open('/terminos/', { consent: true })
  assert.ok(await legal.isHidden('#consent'))
})
