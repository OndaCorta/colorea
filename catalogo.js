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
  { archivo: 'dibujos/animalesbus.svg', nombre: 'Animales en bus', categoria: 'animales', emoji: '🚌' },
  { archivo: 'dibujos/ballenato.svg', nombre: 'Ballena y sus amigos', categoria: 'animales', emoji: '🐋' },
  { archivo: 'dibujos/caballodemar.svg', nombre: 'Caballito de mar', categoria: 'animales', emoji: '🌊' },
  { archivo: 'dibujos/delfin.svg', nombre: 'Delfín', categoria: 'animales', emoji: '🐬' },
  { archivo: 'dibujos/granja.svg', nombre: 'La granja', categoria: 'animales', emoji: '🐴' },
  { archivo: 'dibujos/hipopotamo.svg', nombre: 'Hipopótamo y sandía', categoria: 'animales', emoji: '🦛' },
  { archivo: 'dibujos/gatoslectores.svg', nombre: 'Gatos y libros', categoria: 'lectura', emoji: '📚' },
  { archivo: 'dibujos/dragon.svg', nombre: 'Dragón y castillo', categoria: 'fantasia', emoji: '🐉' },
  { archivo: 'dibujos/flores.svg', nombre: 'Flores y mariposas', categoria: 'naturaleza', emoji: '🦋' },
  { archivo: 'dibujos/floresgirasol.svg', nombre: 'Jardín con girasol', categoria: 'naturaleza', emoji: '🌻' },
  { archivo: 'dibujos/floresmaravilla.svg', nombre: 'Maravillas', categoria: 'naturaleza', emoji: '🌼' },
  { archivo: 'dibujos/floresregar.svg', nombre: 'Regando las flores', categoria: 'naturaleza', emoji: '🌷' },
  { archivo: 'dibujos/bicicleta.svg', nombre: 'Bicicleta con corazones', categoria: 'fantasia', emoji: '🚲' },
  { archivo: 'dibujos/heladocono.svg', nombre: 'Helado de cono', categoria: 'fantasia', emoji: '🍦' },
  { archivo: 'dibujos/helados.svg', nombre: 'Paletas heladas', categoria: 'fantasia', emoji: '🍭' },
  { archivo: 'dibujos/medusa.svg', nombre: 'Medusa', categoria: 'animales', emoji: '🪼' },
  { archivo: 'dibujos/ovejas.svg', nombre: 'Ovejas bajo la lluvia', categoria: 'animales', emoji: '🐑' },
  { archivo: 'dibujos/pezglobo.svg', nombre: 'Pez globo', categoria: 'animales', emoji: '🐡' },
  { archivo: 'dibujos/picaflor.svg', nombre: 'Picaflores', categoria: 'naturaleza', emoji: '🐦' },
  { archivo: 'dibujos/sol.svg', nombre: 'Sol con lentes', categoria: 'naturaleza', emoji: '🌞' },
  { archivo: 'dibujos/sandalias.svg', nombre: 'Día de playa', categoria: 'naturaleza', emoji: '🏖️' },
  { archivo: 'dibujos/sirenas.svg', nombre: 'Tres sirenas', categoria: 'fantasia', emoji: '🧜' },
  { archivo: 'dibujos/unicornioestrellas.svg', nombre: 'Unicornio dormilón', categoria: 'fantasia', emoji: '🌙' },
  { archivo: 'dibujos/treshelados.svg', nombre: 'Tres helados', categoria: 'fantasia', emoji: '🍦' },

  // Copia esta línea para cada dibujo nuevo que subas:
  // { archivo: 'dibujos/MI-ARCHIVO.svg', nombre: 'Nombre del dibujo', categoria: 'animales', emoji: '🐾' },
];
