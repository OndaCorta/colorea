/* ===========================================
   Banco de dibujos de la Sala Infantil
   -------------------------------------------
   Para agregar un dibujo:
   1. Sube tu archivo (.svg, .png, .jpg o .webp) a la carpeta "dibujos/".
   2. Agrega una línea con el mismo nombre de archivo más abajo.
   3. Guarda y sube ambos archivos al repositorio.

   Categorías: animales | naturaleza | maule | lectura | fantasia
   Los dibujos nuevos aparecen solos en la galería.
   =========================================== */

const CATALOGO_DIBUJOS = [
  { archivo: 'dibujos/lectoraOso.svg', nombre: 'Lectora y oso', categoria: 'lectura', emoji: '🐻' },
  { archivo: 'dibujos/lectorOSO.svg', nombre: 'Lector y oso', categoria: 'lectura', emoji: '🐻' },
  { archivo: 'dibujos/lector100pie.svg', nombre: 'Lector y ciempiés', categoria: 'lectura', emoji: '🐛' },
  { archivo: 'dibujos/lectorCaracol.svg', nombre: 'Lector y caracol', categoria: 'lectura', emoji: '🐌' },
  { archivo: 'dibujos/lectoraLombriz.svg', nombre: 'Lectora y lombriz', categoria: 'lectura', emoji: '🪱' },
  { archivo: 'dibujos/lectoraZZ.svg', nombre: 'Niña lectora', categoria: 'lectura', emoji: '📖' },
  { archivo: 'dibujos/ratonleo.svg', nombre: 'Ratón lector', categoria: 'lectura', emoji: '🐭' },
  { archivo: 'dibujos/4gatos.svg', nombre: 'Cuatro gatos', categoria: 'animales', emoji: '🐱' },
  { archivo: 'dibujos/ballena.svg', nombre: 'Ballena', categoria: 'animales', emoji: '🐳' },
  { archivo: 'dibujos/pavoreal.svg', nombre: 'Pavo real', categoria: 'animales', emoji: '🦚' },
  { archivo: 'dibujos/tortuga.svg', nombre: 'Tortuga', categoria: 'animales', emoji: '🐢' },
  { archivo: 'dibujos/sirena.svg', nombre: 'Sirena', categoria: 'fantasia', emoji: '🧜' },
  { archivo: 'dibujos/unicornio.svg', nombre: 'Unicornio', categoria: 'fantasia', emoji: '🦄' },

  // Copia esta línea para cada dibujo nuevo que subas:
  // { archivo: 'dibujos/MI-ARCHIVO.svg', nombre: 'Nombre del dibujo', categoria: 'animales', emoji: '🐾' },
];
