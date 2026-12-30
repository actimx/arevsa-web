# Auditoría (antes del rediseño)

## arevsa-web (público)
- Commit base `fc9c85d`. `index.html` de una sola página de minisplits, renderizada en el navegador por `support.js` (generado, con React en tiempo de ejecución).
- `CNAME`, `robots.txt`, `sitemap.xml` (solo `/`), `img/` (fotos, un video y `map.png`), `uploads/` (volante).
- Publicado con GitHub Pages. Anclas: `#servicios`, `#paquetes`, `#galeria`, `#cobertura`, `#contacto`.
- JSON-LD `HVACBusiness`.

## arevsa-shop (privado)
- Commit base `008421e`. Sitio estático sin dependencias: `public/index.html`, `catalog.js`, `shop.js`; pruebas `test.cjs` (Node) y `test.py` (Playwright de Python).
- 58 SKU en seis grupos: 1xx boilers, 2xx mantenimiento, 3xx reparación, 4xx instalación, 5xx electricidad, 6xx estufas y plomería.
- Precios: están en `public/catalog.js`; no se copian aquí.
- Reglas en `shop.js`: 201–203 permiten 1 a 3 equipos y usan el precio de 205–207 desde dos; `from` antepone "Desde"; `unit` indica por equipo o por metro; `?s=SKU` selecciona el servicio.
- WhatsApp 528130777662. El mensaje es un borrador; no agenda ni cobra.

## Hallazgos que requieren decisión
- `uploads/Arevsa_flyer.jpeg` muestra otro teléfono (811 242 9289) y precios de mantenimiento distintos a los del catálogo. Sigue publicado en su URL, sin enlaces.
- El mapa original dice "Profesionales certificados". La versión web recorta esa franja.
- La página anterior mostraba cinco reseñas sin fuente verificable. No se migraron.
- El README de Shop pide confirmar el tarifario y agregar aviso de privacidad antes de producción.

## Riesgos y compatibilidad
- Repositorio público que depende de uno privado: la compilación necesita una llave de solo lectura.
- Fusionar sin cambiar la fuente de GitHub Pages rompería el sitio publicado (ver [despliegue](DEPLOYMENT.md)).
