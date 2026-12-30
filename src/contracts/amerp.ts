/** Contratos preparatorios para AMERP. No hay endpoints ni llamadas todavía. */
export type Sku = number
export interface ServiceReference { slug: string }
export interface CatalogReference { repo: string; commit: string; sku: Sku }
export interface ProductReference { externalId: string; storeUrl?: string }
export interface CampaignSource { source?: string; medium?: string; campaign?: string; content?: string; term?: string }
export type LeadSource = 'home' | 'minisplits' | 'boilers' | 'electricidad' | 'electrodomesticos' | 'cotizar' | 'negocios' | 'shop' | 'ads'
export interface QuotationReference { catalog: CatalogReference; quantity: number }
export interface Lead { source: LeadSource; campaign?: CampaignSource }
export interface CustomerRequest { lead: Lead; service?: ServiceReference; quotation?: QuotationReference; product?: ProductReference }
