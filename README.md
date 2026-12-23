# Colorea en la Biblio

Dibujos para colorear **gratis** para niñas, niños y familias, creados para la **Sala Infantil de la Biblioteca Pública del Maule** (Talca). Se puede pintar en la pantalla, armar una lámina con el nombre, convertir una foto en dibujo o imprimir para colorear con lápices y crayones.

**Sin registro, sin publicidad, sin créditos ni marcas de agua.** Todo funciona dentro del navegador: las fotos no se suben a ningún servidor.

**Sitio publicado:** `https://ondacorta.github.io/SalaInfantil-colorear/` *(ajusta la URL si usas otro nombre de repositorio o cuenta)*

---

## Qué se puede hacer

| Sección | Qué hace |
| --- | --- |
| **Galería** | 12 dibujos listos para pintar o imprimir (animales, naturaleza, Mi Maule, lectura, fantasía). |
| **Colorear** | Rellenar con balde, pincel, goma, paleta de 22 colores + color personalizado, grosor, deshacer, limpiar, guardar PNG e imprimir. |
| **Mi nombre** | Escribe un nombre, elige decoración (estrellas, flores, bichitos, espacio, mar) y genera una lámina para colorear, guardar o imprimir. |
| **Mi foto** | Convierte una foto en dibujo de líneas con detector de bordes. **Procesamiento local**, sin subir archivos. Ajusta detalle y grosor. |
| **Dibujo libre** | Una hoja en blanco para dibujar desde cero y guardar. |

---

## Cómo está armado

| Archivo | Para qué sirve |
| --- | --- |
| `index.html` | La página, los textos y los controles. |
| `dibujos.js` | **Lo único que hay que editar para agregar dibujos a la galería.** |
| `estilos.css` | Colores, tipografía, diseño responsivo y estilos de impresión. |
| `app.js` | Pintura (relleno, pincel, goma), generador de nombres, conversión de fotos y dibujo libre. |
| `favicon.svg` | Ícono del sitio. |

No hay que compilar ni instalar nada. GitHub Pages publica los archivos tal como están.

---

## Agregar un dibujo a la galería

1. Abre `dibujos.js` y copia un bloque:

```js
{
  id: 'mariposa',
  nombre: 'Mariposa',
  categoria: 'animales',        // animales | naturaleza | maule | lectura | fantasia
  emoji: '🦋',
  svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 800">
    <rect width="800" height="800" fill="white"/>
    <!-- dibujo con relleno blanco y trazo oscuro #2f2f2f -->
  </svg>`
}
```

2. Cambia `id` (sin espacios ni tildes), `nombre`, `categoria`, `emoji` y el SVG.
3. **Consejo para que el balde funcione bien:** las figuras deben tener `fill="white"` y `stroke="#2f2f2f"` y estar cerradas. Las líneas sueltas (`fill="none"`) se ven pero no se rellenan.
4. Guarda y sube a `main`. GitHub Pages actualiza el sitio en unos minutos.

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
python -m http.server 8000
```

Luego visita <http://localhost:8000>. También puedes abrir `index.html` directamente con doble clic.

---

## Publicar en GitHub Pages

1. Crea el repositorio (público) y sube todos los archivos a `main`.
2. En GitHub: **Settings → Pages → Deploy from a branch → main / (root)**.
3. Espera unos minutos. La URL será `https://<usuario>.github.io/<nombre-del-repo>/`.
4. Si usas un dominio propio, agrégalo en **Settings → Pages → Custom domain** y actualiza el `Sitio publicado` de arriba.

---

## Privacidad y accesibilidad

- **Sin cuentas, sin cookies de seguimiento, sin analytics.** Ninguna foto sale del dispositivo.
- Se puede usar con teclado (pestañas con flechas, foco visible) y con pantalla táctil en tabletas o celulares.
- Botones y letras grandes, pensados para manos pequeñas.
- Respeta `prefers-reduced-motion` y tiene estilos específicos para imprimir en papel.

---

Hecho con cariño para colorear en familia desde el Maule. 💛
