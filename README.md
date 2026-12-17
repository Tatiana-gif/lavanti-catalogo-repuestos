# Lavanti Repuestos

Aplicación web para consultar y gestionar repuestos de **lavadoras y secadoras industriales**,
hecha como prueba técnica para Lavanti (Desarrollador Full Stack Junior).

> **Datos de ejemplo.** Productos, precios (COP), stock y compatibilidades son ficticios y solo
> sirven para la demostración. Las marcas son "Genérica": no son repuestos oficiales de ningún fabricante.

## Qué hace

- **Catálogo:** búsqueda por palabras (en cualquier orden, sin tildes), filtro por categoría y
  tarjetas con foto, referencia, precio, compatibilidad y estado del stock.
- **Inventario:** resumen (referencias, unidades, stock bajo, agotados), barra de nivel frente al
  stock mínimo, filtro "Solo stock bajo o agotado", **salidas y ajustes de stock** sin permitir
  negativos y los últimos movimientos.
- **Asistente:** burbuja flotante con un chatbot de Gemini que responde sobre referencias, precios, disponibilidad y
  compatibilidad usando solo el catálogo. No vende ni reserva.
- Modo claro y oscuro, uso con teclado y diseño para celular, tablet y computador.
- Sin login, carrito ni pagos, como pide la prueba.

## Stack

- Vue 3 + TypeScript + Vite, Tailwind CSS v4, fuente Manrope (local, sin CDN).
- Supabase (PostgreSQL) con RLS.
- Función de servidor en Vercel (`api/chat.ts`) que llama a la API de Gemini.
- Pruebas con `node --test` y PGlite (Postgres en memoria).

## Estructura

```
api/chat.ts                 Función de servidor del chatbot (la clave de Gemini vive solo aquí)
src/components/catalog/     Vista Catálogo: filtros, tarjeta, foto con respaldo
src/components/inventory/   Vista Inventario: resumen, filas, barra de stock, movimientos, líneas animadas
src/components/stock/       Ventana para registrar salidas y ajustes
src/components/chat/        Asistente en burbuja flotante, encima de las vistas
src/components/layout/      Barra superior, navegación, pie y estados de carga
src/composables/            Estado y lógica reutilizable (productos, filtros, movimientos, chat, tema, vista)
src/lib/                    Funciones puras: cliente Supabase, formato, búsqueda, reglas de stock
src/types/                  Tipos compartidos
supabase/migrations/        Todos los cambios de la base de datos, en orden
public/repuestos/           Fotos de los productos (WebP 4:3)
public/iconos/              Íconos de categoría
tests/                      Pruebas de base de datos, búsqueda, stock y chatbot
```

## Cómo correrlo

Requisitos: Node 22.18 o superior.

```bash
npm install
cp .env.example .env    # y completa los valores
npm run dev             # http://localhost:5173 (incluye /api/chat en local)
npm test                # pruebas
npm run build           # compilación de producción
```

Para crear la base de datos, aplica en orden los archivos de `supabase/migrations/` en un proyecto
de Supabase.

## Variables de entorno

| Variable | Dónde se usa | Notas |
|---|---|---|
| `VITE_SUPABASE_URL` | Navegador y servidor | URL del proyecto de Supabase |
| `VITE_SUPABASE_PUBLISHABLE_KEY` | Navegador y servidor | Clave pública (publishable); RLS limita lo que permite |
| `GEMINI_API_KEY` | Solo servidor (`api/chat.ts`) | **Nunca** con prefijo `VITE_`, para que no llegue al navegador |
| `GEMINI_MODEL` | Solo servidor, opcional | Por defecto `gemini-flash-latest`, con respaldo `gemini-flash-lite-latest` |

En Vercel se configuran las mismas variables en *Settings → Environment Variables*.

## Decisiones de seguridad

- **RLS activado en todas las tablas.** El público solo puede **leer** categorías, productos y movimientos.
- **Ninguna escritura directa.** La única forma de cambiar el stock es la función
  `register_stock_movement`, que valida tipo y cantidad, bloquea la fila, impide stock negativo y
  guarda el movimiento. Es `SECURITY DEFINER` y el rol anónimo puede ejecutarla: el asesor de
  Supabase lo marca como advertencia y es intencional en esta demo sin login.
- **La clave de Gemini nunca va al frontend.** El navegador llama a `/api/chat`; el servidor valida
  los mensajes (máximo 500 caracteres, últimos 8), lee el catálogo y llama a Gemini.
- El chat muestra el texto como texto (sin `v-html`), así una respuesta no puede inyectar HTML.
- `.env` está en `.gitignore`; `.env.example` no tiene valores reales.

### Qué faltaría en producción

- **Login y roles para ajustar stock.** Hoy cualquier visitante puede registrar salidas y ajustes;
  en producción solo personal autorizado debería hacerlo (Supabase Auth y políticas por rol).
- **Límite de uso del chatbot** (por IP o por usuario) para no agotar la cuota de Gemini.
- Una sola fuente para las categorías y datos reales de precios y compatibilidades.

## Datos de ejemplo

16 repuestos en 6 categorías (motor y transmisión, agua y drenaje, control eléctrico, sensores y
seguridad, sellos y suspensión, secado). 2 tienen stock bajo (MOT-003 y SEN-001) y 1 está agotado
(AGU-002). Se cargan con la migración `20261217225929_lavanderia_catalog.sql`.

## Créditos de imágenes

Las fotos son de Wikimedia Commons, con licencias Creative Commons o de dominio público; no provienen
de lavanti.com. Autor, licencia y enlace de cada una están en [CREDITOS.md](CREDITOS.md), y la app
enlaza a ese archivo desde su pie. Los íconos de categoría se hicieron para este proyecto. La app
no usa el logo oficial de Lavanti.
