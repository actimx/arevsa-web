# Pruebas

`npm test` (después de compilar):
- 58 SKU: etiqueta, título, precio, unidad, detalle, teléfono y cuerpo del mensaje iguales al cotizador original del commit fijado. La primera línea (origen) se prueba aparte.
- Dos equipos de 1 t = $1,600, desde 201 y desde 205.
- SKU inicial y origen por página; parámetros inválidos; copiar enlace y evento.
- Tienda deshabilitada, borradores no publicados, sin rastreadores.
- SEO, CNAME, sitemap, 404; enlaces, anclas e imágenes; `#paquetes` y UTM.
- Sin desbordamiento horizontal en 360, 390, 430, 768, 1366 y 1920 px; menú móvil; sin errores de consola.

En arevsa-shop: `node test.cjs` y `python test.py`.

No se envían mensajes de WhatsApp. No se probó en teléfonos reales, ni WhatsApp Web, ni Web Share, ni el workflow en GitHub.
