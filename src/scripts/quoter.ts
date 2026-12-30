// Complementos sobre el cotizador original. No calcula precios ni arma mensajes.
import { site } from '../config/site'
import { track, utm } from './site'

const byId = <T extends HTMLElement>(id: string) => document.getElementById(id) as T
const sku = () => Number(byId('tag').textContent?.match(/\d{3}/)?.[0])
const link = () => {
  const q = utm()
  q.set('s', String(sku()))
  return `${site.url}/cotizar/?${q}`
}
const status = byId('quote-status')

byId('group').addEventListener('change', () => track('select_service', { sku: sku() }))
byId('item').addEventListener('change', () => track('select_sku', { sku: sku() }))
byId('count').addEventListener('change', () => track('change_quantity', { sku: sku(), quantity: Number(byId<HTMLSelectElement>('count').value) }))

byId('copy-link').addEventListener('click', async () => {
  const url = link()
  try {
    await navigator.clipboard.writeText(url)
    status.textContent = 'Enlace copiado.'
  } catch {
    status.textContent = url
  }
  track('copy_quote_link', { sku: sku() })
})

const share = byId('share-link')
if ('share' in navigator) {
  share.hidden = false
  share.addEventListener('click', async () => {
    try {
      await navigator.share({ title: 'Cotización AREVSA', url: link() })
      track('share_quote', { sku: sku() })
    } catch { /* el usuario canceló */ }
  })
}

new IntersectionObserver((entries, observer) => {
  if (!entries.some(e => e.isIntersecting)) return
  track('open_quote', { sku: sku() })
  observer.disconnect()
}).observe(byId('cotizador'))
