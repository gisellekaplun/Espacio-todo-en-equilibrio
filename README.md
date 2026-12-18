# Espacio Todo en Equilibrio

Sitio web estático responsive en HTML, CSS y JavaScript. No requiere base de datos ni servidor de aplicación.

## Ejecutar localmente

```bash
python3 -m http.server 3000
```
Abrí http://localhost:3000.

## Archivos

- `index.html`: contenido y estructura.
- `styles.css`: diseño responsive.
- `app.js`: menú móvil, WhatsApp y año del copyright.
- `manus-routes.json` y `public/manus-routes.json`: manifiesto de rutas.

## Datos confirmados

Dirección: Av. Tomás Espora 8052, B1856 Glew, Provincia de Buenos Aires, Argentina.
WhatsApp: +54 9 11 5666-8870 (`5491156668870` en `app.js`).

Google Maps muestra la ficha de Espacio Todo en Equilibrio y, al momento de la consulta, indica “abierto · cierra a las 20:00”. Para no convertir el horario de hoy en un horario semanal permanente, el sitio enlaza a la ficha oficial para ver las horas actualizadas.

## Imágenes

Las imágenes de muestra se cargan desde rutas públicas de Manus Storage definidas en `index.html`. Para alojar el proyecto fuera de Manus, descarga/copia las imágenes a `public/images/` y cambia sus `src` a rutas locales.
