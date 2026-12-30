# Arquitectura

Astro 7 con TypeScript, salida estática, sin backend ni base de datos. El navegador ya no carga React ni `support.js`; sus responsabilidades (plantilla, preguntas frecuentes, galería) son ahora HTML, `<details>` y desplazamiento nativo.

```
src/config       contacto, cotizador, tienda, analítica
src/content      especialidades, problemas, fotos (sin precios)
src/components   secciones reutilizables y envoltura del cotizador
src/pages        una página por URL
src/scripts      campaña/eventos y complementos del cotizador
src/contracts    tipos para AMERP
scripts/         obtención del cotizador, enlaces y capturas
```

## Agregar una especialidad
1. En `src/content/services.ts`, cambia su estado a `active` y completa `summary`.
2. Crea `src/pages/<slug>.astro` (copia `boilers.astro`).
3. Sin SKU en Shop, usa botones de WhatsApp; no escribas precios aquí.

Solo las especialidades `active` aparecen en el menú y el sitemap. `partner`, `draft` y `disabled` no generan página. Las pruebas verifican que los borradores no se publiquen.

## Analítica
`track()` emite el evento local `arevsa:track` (nombre, página, SKU, cantidad). Solo escribe en `dataLayer` si `analytics.enabled`. No hay cargadores de GA4, GTM ni Meta: se agregan junto con el aviso de privacidad y el consentimiento.
