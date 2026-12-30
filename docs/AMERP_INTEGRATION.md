# AMERP

Sin llamadas, endpoints ni credenciales. `src/contracts/amerp.ts` define los tipos.

Estrategia futura (ver `AGENTS.md` de arevsa-shop):
- El SKU actual es la referencia comercial; `repo@commit` identifica la versión de precios cotizada.
- AMERP importa el catálogo de forma idempotente y recalcula del lado del servidor.
- Un clic en WhatsApp no es prospecto confirmado, cita ni venta.
- Sustituir el catálogo estático por API solo después de comparar las 58 reglas, con consulta manual si el servicio falla.
