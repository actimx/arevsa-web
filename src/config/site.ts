export const site = {
  name: 'AREVSA Multiservicios',
  slogan: 'Ingeniería creativa para ti, tu negocio y tu familia.',
  claim: 'Soluciones para tu hogar y negocio, en un solo lugar.',
  url: 'https://arevsa.com',
  whatsapp: '528130777662',
  phone: '81 3077 7662',
  city: 'Guadalupe',
  coverage: ['Guadalupe', 'Monterrey', 'San Nicolás', 'Apodaca', 'San Pedro'],
}

export const quotation = { enabled: true }

export const shop = {
  enabled: false,
  baseUrl: 'https://shop.arevsa.com',
  fallback: 'whatsapp' as const,
  // Definir cuando la tienda tenga rutas reales; mientras estén vacías se enlaza a baseUrl.
  routes: { minisplits: '', boilers: '', refacciones: '', relacionados: '' },
}

// Sin identificadores no se carga nada. Antes de activar: aviso de privacidad y consentimiento.
export const analytics = { enabled: false, ga4Id: '', gtmId: '', metaPixelId: '' }

// Publicar solo reseñas verificables y con permiso del cliente.
export const testimonials: { quote: string; author: string; source: string }[] = []

export const wa = (message: string) => `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`
