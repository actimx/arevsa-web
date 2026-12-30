# AREVSA Multiservicios (arevsa.com)

Sitio estático en Astro. El cotizador **no vive aquí**: se toma de `actimx/arevsa-shop` al compilar.

## Desarrollo

Requiere Node 22.12+ y acceso de lectura a `arevsa-shop`.

```bash
npm ci
```

```bash
npm run build
```

```bash
npm test
```

Con un clon local de Shop que contenga el commit fijado: `AREVSA_SHOP_DIR=../arevsa-shop npm run build`.
Las pruebas usan Playwright (`npx playwright install chromium`). `node scripts/capturas.mjs` genera `capturas/`.

## Dónde cambiar cada cosa

| Qué | Dónde |
|---|---|
| Precios, SKU, reglas, mensajes | `arevsa-shop` (después actualizar `shop.lock.json`) |
| Especialidades y estados | `src/content/services.ts` |
| Contacto, tienda, analítica, reseñas | `src/config/site.ts` |
| Diseño | `src/styles/global.css` |

Documentación en [`docs/`](docs/PROGRESS.md). **Antes de fusionar a `main`, lee [`docs/DEPLOYMENT.md`](docs/DEPLOYMENT.md).**
