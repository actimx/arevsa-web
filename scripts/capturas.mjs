// Evidencia visual en capturas/ (no se versiona).
import { mkdirSync } from 'node:fs'
import { chromium } from 'playwright'
import { serve } from '../tests/server.mjs'

const accept = () => localStorage.setItem('arevsa-consent', '2026-12')
const server = await serve()
const browser = await chromium.launch()
mkdirSync('capturas', { recursive: true })
const shots = [
  ['inicio-escritorio', '/', 1366], ['inicio-movil', '/', 390], ['cotizador-integrado', '/', 1366, '#cotizador'],
  ['cotizar', '/cotizar/?s=205', 390], ['minisplits', '/minisplits/', 1366], ['electricidad', '/electricidad/', 1366],
  ['boilers', '/boilers/', 1366], ['electrodomesticos', '/electrodomesticos/', 1366], ['menu-movil', '/', 390, 'menu'], ['cookies-escritorio', '/', 1366], ['cookies-movil', '/', 390],
]
for (const [name, path, width, target] of shots) {
  const page = await browser.newPage({ viewport: { width, height: 850 } })
  if (!name.startsWith('cookies')) await page.addInitScript(accept)
  await page.goto(server.url + path)
  await page.evaluate(async () => {
    for (const img of document.images) { img.loading = 'eager'; await img.decode().catch(() => {}) }
    await document.fonts.ready
  })
  const out = { path: `capturas/${name}.png` }
  if (target === 'menu') { await page.click('.menu summary'); await page.screenshot(out) }
  else if (name.startsWith('cookies')) await page.screenshot(out)
  else if (target) await page.locator(target).screenshot(out)
  else await page.screenshot({ ...out, fullPage: true })
  await page.close()
}
await browser.close()
server.close()
