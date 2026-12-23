# Colorea en la Biblio

Dibujos para colorear **gratis** para niñas, niños y familias, creados para la **Sala Infantil de la Biblioteca Pública del Maule** (Talca). Se puede pintar en la pantalla, armar una lámina con el nombre, convertir una foto en dibujo o imprimir para colorear con lápices y crayones.

**Sin registro, sin publicidad, sin créditos ni marcas de agua.** Todo funciona dentro del navegador: las fotos no se suben a ningún servidor.

**Sitio publicado:** https://ondacorta.github.io/colorea/

---

## Qué se puede hacer

| Sección | Qué hace |
| --- | --- |
| **Galería** | 14 dibujos listos para pintar o imprimir (animales, naturaleza, Mi Maule, lectura, fantasía), más los que agregues al banco. |
| **Colorear** | Rellenar con balde, pincel, goma, paleta de 22 colores + color personalizado, grosor, deshacer, limpiar, guardar PNG e imprimir. |
| **Mi nombre** | Escribe un nombre, elige decoración (estrellas, flores, bichitos, espacio, mar) y genera una lámina para colorear, guardar o imprimir. |
| **Mi foto** | Convierte una foto en dibujo de líneas con detector de bordes. **Procesamiento local**, sin subir archivos. Ajusta detalle y grosor. |
| **Dibujo libre** | Una hoja en blanco para dibujar desde cero y guardar. |

---

## Cómo está armado

| Archivo | Para qué sirve |
| --- | --- |
| `index.html` | La página, los textos y los controles. |
| `catalogo.js` | **Lista de dibujos del banco:** aquí se registran los archivos que subas a `dibujos/`. |
| `dibujos/` | **Carpeta para tus dibujos** (`.svg`, `.png`, `.jpg`, `.webp`). |
| `dibujos.js` | Los 12 dibujos originales (SVG integrados). |
| `estilos.css` | Colores, tipografía, diseño responsivo y estilos de impresión. |
| `app.js` | Pintura (relleno, pincel, goma), generador de nombres, conversión de fotos, dibujo libre y carga del banco. |
| `favicon.svg` | Ícono del sitio. |

No hay que compilar ni instalar nada. GitHub Pages publica los archivos tal como están.

---

## Banco de dibujos: subir tus propios dibujos

Es la forma más fácil de ir sumando dibujos sin tocar el código del sitio:

1. Sube tu archivo a la carpeta **`dibujos/`** del repositorio. Sirven `.svg`, `.png`, `.jpg` y `.webp`.
   - Si es un **SVG para colorear**, conviene que tenga `viewBox="0 0 800 800"`, relleno blanco (`fill="white"`) y trazo oscuro (`stroke="#2f2f2f"`) en figuras cerradas; así funciona el balde de color.
   - Si es una **foto o imagen PNG/JPG**, sube preferiblemente una imagen de líneas negras sobre fondo blanco (por ejemplo una generada con la sección «Mi foto»).
2. Abre **`catalogo.js`** y agrega una línea con el nombre exacto del archivo:

```js
{ archivo: 'dibujos/MI-ARCHIVO.svg', nombre: 'Nombre del dibujo', categoria: 'animales', emoji: '🐾' },
```

   Categorías válidas: `animales`, `naturaleza`, `maule`, `lectura`, `fantasia`.
3. Guarda y sube **los dos archivos** (`dibujos/...` y `catalogo.js`) a `main`. El dibujo aparece solo en la galería, se puede pintar en línea e imprimir.
4. **Importante:** subir el archivo a `dibujos/` no basta: debe estar registrado en `catalogo.js` para que aparezca en la galería.
5. Si no ves el dibujo nuevo al recargar, presiona **Ctrl + F5** (o sube `index.html` aumentando el número de `?v=10` a `?v=11`, etc., para renovar la caché del navegador).

Ya hay dos ejemplos listos en `dibujos/`: `estrella.svg` y `casita.svg`.

---

## Agregar un dibujo directamente en el código (opcional)

Los 12 dibujos originales están como SVG dentro de `dibujos.js`. Para modificarlos, copia uno de los bloques, cambia `id` (sin espacios ni tildes), `nombre`, `categoria`, `emoji` y el SVG, y guarda.

**Consejo para que el balde funcione bien:** las figuras deben tener `fill="white"` y `stroke="#2f2f2f"` y estar cerradas. Las líneas sueltas (`fill="none"`) se ven pero no se rellenan.

---

## Datos de la biblioteca

Ya están puestos en el pie de `index.html`:

- **Dirección:** Calle 1 Sur 1026, Talca, Región del Maule.
- **Horario:** lunes a jueves, 9:00 a 18:00; viernes, 9:00 a 17:00; sábados, 10:00 a 15:00.
- **Correo:** bibliotecapublicadelmaule@gmail.com
- **Instagram:** [@bibliotecapublicadelmaule](https://www.instagram.com/bibliotecapublicadelmaule/)

Si algún dato cambia, edítalo en `index.html`.

---

## Verlo en tu computador

```bash
py -m http.server 8000
```

Luego visita <http://localhost:8000>. Para que el banco de dibujos cargue los archivos de la carpeta `dibujos/`, usa este servidor local (abrir `index.html` con doble clic puede bloquear la carga de archivos por seguridad del navegador).

---

## Publicar en GitHub Pages

1. Crea el repositorio (público) y sube todos los archivos a `main`.
2. En GitHub: **Settings → Pages → Deploy from a branch → main / (root)**.
3. Espera unos minutos. En este proyecto la URL es `https://ondacorta.github.io/colorea/`.
4. Si usas un dominio propio, agrégalo en **Settings → Pages → Custom domain** y actualiza el `Sitio publicado` de arriba.

---

## ¿Y Vercel?

GitHub Pages ya publica este sitio **gratis** en `https://ondacorta.github.io/colorea/`, sin configurar nada más. Si de todas formas quieres publicarlo también en Vercel con un dominio propio:

1. En <https://vercel.com>, inicia sesión con GitHub → **Add New → Project → Import** el repositorio `ondacorta/colorea`.
2. **Framework Preset:** `Other` (u `Other (Static)`), **Build Command:** vacío, **Output Directory:** `./` → **Deploy**.
3. Para ponerle dominio propio: **Project → Settings → Domains → Add**.
   - Si es un subdominio (ej. `colorea.tudominio.cl`): en tu registrador crea un registro **CNAME** apuntando a `cname.vercel-dns.com`.
   - Si es el dominio raíz (ej. `tudominio.cl`): crea un registro **A** apuntando a `76.76.21.21`.
   - Vercel activa el certificado HTTPS automáticamente.
4. **Importante:** no pongas el mismo dominio personalizado en GitHub Pages y en Vercel a la vez; elige solo uno.

### Activar estadísticas de visitas (Vercel Web Analytics)

1. En el panel de Vercel, abre tu proyecto → **Analytics** → **Enable**.
2. Vercel te mostrará un `<script>` con una ruta única (`/_vercel/insights/.../script.js`). Pégalo en `index.html` justo antes de `</body>`, donde dice el comentario «Estadísticas (opcional)».
3. Sube `index.html` a `main` (o haz **Redeploy** en Vercel). **Importante:** activar Analytics y recién después volver a desplegar; si se hace al revés, el script da 404.
4. En unos minutos (puede demorar hasta 1 hora) verás visitantes, vistas de página, país y dispositivo en **Analytics**. En el plan gratuito (Hobby) incluye hasta 50.000 eventos al mes y **no usa cookies**.

Los eventos personalizados (por ejemplo, cuántas veces se pinta cada dibujo) requieren plan Pro; si te interesa, se pueden agregar después.

---

## Privacidad y accesibilidad

- **Sin cuentas, sin cookies de seguimiento.** Ninguna foto sale del dispositivo. Si activas Vercel Web Analytics, solo se cuentan visitas de forma anónima y sin cookies.
- Se puede usar con teclado (pestañas con flechas, foco visible) y con pantalla táctil en tabletas o celulares.
- Botones y letras grandes, pensados para manos pequeñas.
- Respeta `prefers-reduced-motion` y tiene estilos específicos para imprimir en papel.

---

Hecho con cariño para colorear en familia desde el Maule. 💛
