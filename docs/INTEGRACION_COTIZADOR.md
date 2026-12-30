# Integración del cotizador

## Estrategia: artefacto de compilación fijado a un commit
`scripts/shop.mjs` lee de `arevsa-shop`, en el SHA de `shop.lock.json`:
- las dos `<section>` de `<main>` en `public/index.html`,
- `public/catalog.js` y `public/shop.js`, sin modificarlos.

Nada de eso se versiona aquí. Si faltan los elementos esperados o no hay acceso, la compilación falla.

Descartado: iframe (Shop aún no está publicado y el sitio quedaría dependiendo de él), submódulo (expone una dependencia privada a cualquiera que clone) y copia manual (dos catálogos).

## Cambio en Shop
Rama `feature/cotizador-embebible`: `window.AREVSA_QUOTE = { origin, defaultSku }`. Sin él, Shop se comporta igual.

## Actualizar precios o servicios
1. Cambia `public/catalog.js` en Shop y ejecuta `node test.cjs`.
2. Fusiona en Shop.
3. Pon el SHA completo en `shop.lock.json` de arevsa-web, ejecuta `npm run build`, `npm test` y `npm run enlaces`.
4. Publica. **Cambiar Shop no cambia arevsa.com hasta este paso.**

Después de fusionar el PR inicial de Shop, actualiza el SHA al commit de `main`.

## Acceso para GitHub Actions
`GITHUB_TOKEN` no puede leer otro repositorio privado. Se usa una llave de despliegue:

```bash
ssh-keygen -t ed25519 -N '' -C arevsa-web-ci -f shop_key
```

1. `shop_key.pub` → arevsa-shop → Settings → Deploy keys (sin permiso de escritura).
2. `shop_key` → arevsa-web → Settings → Secrets and variables → Actions → `SHOP_DEPLOY_KEY`.
3. Borra ambos archivos.

El contenido compilado (catálogo y precios) es público en el sitio, igual que en cualquier cotizador web.

## Comportamiento
- SKU por `?s=`; si no existe, se usa el inicial de la página.
- "Copiar enlace" genera `/cotizar/?s=SKU` más UTM. Nunca incluye zona, notas ni teléfono. Con tres equipos el enlace abre el paquete de dos.
- "Compartir" aparece solo donde existe Web Share API.
- El origen del mensaje distingue página y `utm_campaign`.
