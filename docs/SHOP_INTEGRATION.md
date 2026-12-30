# Tienda futura

`src/config/site.ts`: `quotation.enabled` y `shop.enabled` son independientes.

Con `shop.enabled = false` las tarjetas de compra abren WhatsApp y no hay enlaces a la tienda, carrito ni productos.

Para activar:
1. Publica la tienda y confirma sus rutas.
2. Llena `shop.routes` y cambia `shop.enabled` a `true`.
3. Actualiza la prueba "tienda deshabilitada" y ejecuta `npm test`.

El cotizador no depende de que la tienda esté disponible: se compila dentro de este sitio.
