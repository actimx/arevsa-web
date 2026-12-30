/** Contenido descriptivo. Los precios y SKU viven en arevsa-shop. */
export type Status = 'active' | 'partner' | 'draft' | 'disabled'
export interface Specialty {
  slug: string
  name: string
  status: Status
  summary?: string
  /** SKU inicial del cotizador; sin él la especialidad se atiende por WhatsApp. */
  sku?: number
}

export const specialties: Specialty[] = [
  { slug: 'minisplits', name: 'Minisplits', status: 'active', sku: 201, summary: 'Instalación, mantenimiento, diagnóstico y reparación.' },
  { slug: 'electricidad', name: 'Electricidad', status: 'active', sku: 500, summary: 'Contactos, lámparas, ventiladores, centros de carga y circuitos.' },
  { slug: 'boilers', name: 'Boilers', status: 'active', sku: 100, summary: 'Instalación, mantenimiento y diagnóstico de paso y depósito.' },
  { slug: 'electrodomesticos', name: 'Electrodomésticos', status: 'active', sku: 600, summary: 'Estufas, lavadoras, secadoras y refrigeradores.' },
  { slug: 'plomeria', name: 'Plomería básica', status: 'draft', sku: 604, summary: 'Llaves, regaderas, fugas visibles, sanitarios y destapes sencillos.' },
  { slug: 'paneles-solares', name: 'Paneles solares', status: 'draft' },
  { slug: 'camaras', name: 'Cámaras y videovigilancia', status: 'draft' },
  { slug: 'domotica', name: 'Domótica', status: 'draft' },
  { slug: 'cargadores-electricos', name: 'Cargadores eléctricos', status: 'draft' },
  { slug: 'tablaroca', name: 'Tablaroca y plafones', status: 'draft' },
  { slug: 'impermeabilizacion', name: 'Impermeabilización', status: 'draft' },
  { slug: 'blog', name: 'Blog', status: 'disabled' },
  { slug: 'promociones', name: 'Promociones', status: 'disabled' },
  { slug: 'polizas-de-mantenimiento', name: 'Pólizas de mantenimiento', status: 'draft' },
]

/** Páginas publicadas. */
export const activePages = specialties.filter(s => s.status === 'active')

export const problems = [
  { label: 'Mi minisplit no enfría', sku: 300 },
  { label: 'Mi minisplit gotea', sku: 301 },
  { label: 'Toca mantenimiento del minisplit', sku: 201 },
  { label: 'Mi boiler no calienta', sku: 100 },
  { label: 'Falla la luz o se bota la pastilla', sku: 500 },
  { label: 'Mi estufa no enciende bien', sku: 600 },
  { label: 'Tengo una fuga de agua', sku: 606 },
  { label: 'Mi lavadora o refrigerador falla', message: 'Hola AREVSA, mi lavadora o refrigerador está fallando. ¿Pueden revisarlo?' },
]

export const photos = [
  { file: 'TR_trabajadores.jpeg', alt: 'Técnicos de AREVSA dando mantenimiento a minisplits en una azotea' },
  { file: 'TRS_trabajador.jpeg', alt: 'Técnico de AREVSA limpiando una unidad exterior' },
  { file: 'TRS_trabajador_2.jpeg', alt: 'Técnico de AREVSA revisando un equipo en azotea' },
  { file: 'TRS_minisplit_3.jpeg', alt: 'Serpentín y piezas de una unidad exterior desarmada' },
  { file: 'TRS_minisplit_4.jpeg', alt: 'Unidad exterior abierta durante el servicio' },
  { file: 'WhatsApp Image 2026-08-14 at 12.14.42 PM.jpeg', alt: 'Manómetros conectados a un equipo para revisar presiones' },
  { file: 'WhatsApp Image 2026-08-14 at 12.14.38 PM (1).jpeg', alt: 'Unidad exterior instalada con sus tuberías' },
  { file: 'WhatsApp Image 2026-08-14 at 12.14.42 PM (5).jpeg', alt: 'Unidad interior sin carcasa durante la limpieza' },
]
