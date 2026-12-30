// Genera docs/ENLACES_WHATSAPP.md desde el catálogo original. No incluye precios.
import { readFileSync, writeFileSync } from 'node:fs'
import vm from 'node:vm'

const dir = new URL('../public/cotizador/', import.meta.url)
const code = ['catalog.js', 'shop.js'].map(f => readFileSync(new URL(f, dir), 'utf8')).join('\n')
const [catalog, groups] = vm.runInNewContext(code.split('const money=')[0] + ';[catalog,groups]')
const { commit } = JSON.parse(readFileSync(new URL('../shop.lock.json', import.meta.url), 'utf8'))

let out = `# Enlaces directos para WhatsApp

Generado con \`npm run enlaces\` desde arevsa-shop@${commit.slice(0, 7)}. No editar a mano.
Los precios no se copian aquí: se ven al abrir cada enlace.

Parámetros admitidos: \`s\` (SKU) y \`utm_source\`, \`utm_medium\`, \`utm_campaign\`, \`utm_content\`, \`utm_term\`.
Un SKU inexistente muestra la selección inicial. Ningún parámetro cambia precios ni el número de WhatsApp.
Los SKU 205 a 207 abren el paquete de dos equipos.
`
for (const [id, name] of Object.entries(groups)) {
  out += `\n## ${name}\n\n| SKU | Servicio | Enlace |\n|---|---|---|\n`
  for (const r of catalog.filter(r => Math.floor(r.sku / 100) === Number(id)))
    out += `| ${r.sku} | ${r.name} | https://arevsa.com/cotizar/?s=${r.sku} |\n`
}
writeFileSync(new URL('../docs/ENLACES_WHATSAPP.md', import.meta.url), out)
console.log(`${catalog.length} enlaces`)
