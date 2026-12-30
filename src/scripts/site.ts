import { analytics } from '../config/site'

const UTM = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term']
export const utm = () => {
  const out = new URLSearchParams()
  const now = new URLSearchParams(location.search)
  for (const k of UTM) {
    const v = (now.get(k) ?? '').replace(/[^\w.-]/g, '').slice(0, 60)
    if (v) out.set(k, v)
  }
  return out
}

/** Solo admite nombres de evento, SKU, cantidad y página. Nunca texto escrito por el cliente. */
export function track(event: string, data: { sku?: number; quantity?: number } = {}) {
  const detail = { event, page: location.pathname, ...data }
  dispatchEvent(new CustomEvent('arevsa:track', { detail }))
  if (analytics.enabled) ((window as any).dataLayer ??= []).push(detail)
}

// Conserva la campaña al navegar dentro del sitio.
const campaign = utm()
if (campaign.size)
  for (const a of document.querySelectorAll<HTMLAnchorElement>('a[href^="/"]')) {
    const url = new URL(a.href)
    for (const [k, v] of campaign) url.searchParams.set(k, v)
    a.href = url.pathname + url.search + url.hash
  }

document.addEventListener('click', e => {
  const a = (e.target as Element).closest('a')
  if (!a) return
  const href = a.getAttribute('href') ?? ''
  if (a.dataset.track) track(a.dataset.track)
  if (href.startsWith('https://wa.me/')) track('click_whatsapp')
  else if (href.startsWith('tel:')) track('click_phone')
  if (a.closest('nav')) a.closest('details')?.removeAttribute('open')
})

const service = document.body.dataset.service
if (service) track('view_service')
