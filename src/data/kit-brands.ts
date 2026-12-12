// Kit de redes · definición de marcas.
//
// El kit es un único motor (components/KitRedes.astro) que se pinta con la
// identidad que se le pase. Aquí viven las dos marcas y el material de origen
// se convierte a la forma que consume el motor.
//
// Añadir una marca nueva = añadir una entrada en BRANDS y KITS, más una página
// de dos líneas en src/pages/.

export interface KitBrand {
  /** Identificador corto; se usa en los nombres de archivo descargados. */
  id: string;
  /** Nombre de la organización, para la interfaz. */
  org: string;
  /** Rótulo que se dibuja sobre las imágenes. En mayúsculas. */
  stamp: string;
  /** Firma gráfica: 'trapecio' dibuja las pegatinas como un trapecio ámbar centrado (CreArtBox). */
  firma?: 'trapecio';
  /** Dominio que firma el pie de las imágenes. */
  site: string;
  /** Logotipo del panel: va fijo arriba a la derecha y es lo que distingue
   *  un kit del otro de un vistazo. Tinta oscura sobre fondo claro. */
  logo: string;
  /** Idioma de los textos que acaban en las imágenes y los pies de foto. */
  copyLang: 'es' | 'en';

  /** 'dark' invierte la interfaz del kit; 'light' la deja sobre papel. */
  theme: 'light' | 'dark';
  /** Radio de los botones: ADAR es de píldora, CreArtBox es recto. */
  radius: string;

  // ── Color ──────────────────────────────────────────────────────────────
  /** Fondo oscuro de las imágenes (y de la interfaz si theme === 'dark'). */
  ink: string;
  /** Tinta clara sobre fondo oscuro (y fondo de la interfaz si es 'light'). */
  paper: string;
  /** La señal: un único acento por imagen. */
  accent: string;
  /** Tinta que se pone encima de la señal. */
  onAccent: string;
  /** Tinta de los titulares que van sobre una foto. */
  overPhotoInk: string;
  /**
   * La escala de tinta para dibujar encima de foto o de fondo oscuro.
   * El manual de CreArtBox lo dice sin rodeos: «fade with ink, not opacity».
   * Para apagar algo se baja de tono, no se le pone alfa, porque el alfa
   * deja pasar la foto y el texto se ensucia distinto en cada imagen.
   */
  sobreFoto: string;
  sobreFotoMedio: string;
  sobreFotoDim: string;
  sobreFotoMudo: string;
  /** El filete: líneas que separan, no que señalan. Nunca ámbar. */
  filete: string;
  /** Tinta del titular de la diapositiva de cierre. */
  ctaInk: string;
  /** Tinta secundaria. */
  inkSoft: string;
  /** Tinta terciaria, para rótulos y metadatos. */
  muted: string;
  /** Filetes y separadores. */
  line: string;
  /** Superficie elevada de la interfaz: tarjetas, campos, modal. */
  card: string;
  /** Fondo de la columna de previsualización. */
  stage: string;

  // ── Paleta de las diapositivas de texto (estilos cinta y marco) ────────
  textBg: string;
  textTitle: string;
  textBody: string;
  textFoot: string;

  // ── Tipografía ─────────────────────────────────────────────────────────
  fontsHref: string;
  /** Familias para canvas (con comillas) y para CSS. */
  display: string;
  ui: string;
  label: string;
  /** Peso de los rótulos pequeños: ADAR 500 (mono), CreArtBox 600. */
  labelWeight: string;
  /** Peso de los titulares. */
  titleWeight: string;
  /** Fuentes a precargar antes de pintar, para que el canvas no use fallback. */
  fontLoads: string[];
  /**
   * Titulares fijados a un tamaño óptico. El canvas no aplica
   * `font-optical-sizing: auto` como el DOM, así que un titular de 230 px sale
   * con el corte de texto (más ancho y grueso) y no con el de display que se
   * ve en la web. `href` pide a Google Fonts instancias estáticas con ese opsz
   * y `family` es el nombre con el que el motor las registra, distinto del de
   * la familia normal para que no se pisen. Solo lo lee el motor de la cola
   * editorial; el kit de ADAR lo ignora y cae a `display`.
   */
  displayPin?: { family: string; href: string };
  /** Tracking de los titulares, en em. El manual de CreArtBox lo fija en -0.015. */
  displayTracking?: number;

  // ── Textos ─────────────────────────────────────────────────────────────
  /** Cómo se llama una ficha: «artículo» en ADAR, «nota» en CreArtBox. */
  unit: { one: string; many: string };
  baseTags: string[];
  ctaTitle: string;
  ctaBody: string;
  captionTail: string;
  captionLead: string;
  newSlide: { title: string; body: string };
  newQuote: { title: string; body: string };
  statusLabels: { publish: string; draft: string };
  /** Aviso en las fichas que aún no tienen URL pública. */
  draftNote: string;

  // ── Revisión ───────────────────────────────────────────────────────────
  /** Archivo del repositorio donde se acumulan las marcas y notas. */
  reviewPath: string;
  /** Clave de localStorage. Festival ADAR la comparte con /borradores/ para
   *  que las dos pantallas vean lo mismo sin tener que subir nada. */
  reviewLS: string;
  /**
   * Plantilla del enlace de edición en el panel; {lang} y {slug} se sustituyen.
   * Vacío = esta marca no se edita desde aquí (CreArtBox todavía no tiene
   * panel propio, su material se escribe a mano en kit-creartbox.ts).
   */
  cmsEditHref: string;
  /**
   * Desde dónde se publica en cada red. El botón «↗» de cada casilla copia el
   * texto de esa red y abre esta página, que es lo más cerca que se puede
   * llegar: ninguna de las tres admite que el texto vaya en el enlace.
   * X no está aquí porque sí lo admite y se compone sobre la marcha.
   * Vacío = esa red no tiene botón.
   */
  redes: { ig: string; fb: string; li: string; tt: string };
  /** ¿La fecha de la pieza es su fecha de publicación? En el blog de ADAR sí;
   *  en CreArtBox es la fecha del concierto, así que en el calendario solo
   *  cuenta la fecha prevista que se ponga a mano. */
  calendarUsesPostDate: boolean;
}

const ADAR_FONTS =
  'https://fonts.googleapis.com/css2?family=Alegreya:ital,wght@0,400..900;1,400..900&family=Alegreya+SC:ital,wght@0,400;0,500;0,700;1,400&family=Chivo:ital,wght@0,300;0,400;0,500;0,700;0,900;1,400;1,700&family=Chivo+Mono:wght@400;500&display=swap';

const CREARTBOX_FONTS =
  'https://fonts.googleapis.com/css2?family=Archivo:ital,wght@0,400;0,500;0,600;0,700;1,400&family=Literata:ital,opsz,wght@0,7..72,400;0,7..72,500;0,7..72,600;0,7..72,700;1,7..72,400&display=swap';

// La web fija los titulares con `font-variation-settings: "opsz" 144`, que en
// Literata (eje de 7 a 72) se queda en 72: el corte de display, de trazo fino y
// más cerrado. Aquí se piden esas mismas instancias ya fijadas.
const CREARTBOX_DISPLAY_PIN =
  'https://fonts.googleapis.com/css2?family=Literata:ital,opsz,wght@0,72,400;0,72,500;1,72,400;1,72,500&display=swap';

export const BRANDS: Record<string, KitBrand> = {
  // ── Festival ADAR · Manual de Marca v2.0 ───────────────────────────────
  adar: {
    id: 'adar',
    org: 'Festival ADAR',
    stamp: 'FESTIVAL ADAR',
    site: 'festivaladar.com',
    logo: '/logos/adar.png',
    copyLang: 'es',
    theme: 'light',
    radius: '999px',

    ink: '#0a0907',
    paper: '#f6f4ee',
    accent: '#f5d72f',
    onAccent: '#0a0907',
    overPhotoInk: '#ffffff',
    sobreFoto: '#ffffff',
    sobreFotoMedio: '#e4e1d8',
    sobreFotoDim: '#b9b4a7',
    sobreFotoMudo: '#8e8a7e',
    filete: '#2a2721',
    ctaInk: '#f5d72f', // la señal: es el titular que se quiere leer primero
    inkSoft: '#1c1a16',
    muted: '#6e6a5c',
    line: 'rgba(10, 9, 7, 0.14)',
    card: '#ffffff',
    stage: '#ece9e0',

    textBg: '#f6f4ee',
    textTitle: '#0a0907',
    textBody: '#1c1a16',
    textFoot: '#6e6a5c',

    fontsHref: ADAR_FONTS,
    display: '"Alegreya", Georgia, serif',
    ui: '"Chivo", system-ui, sans-serif',
    label: '"Chivo Mono", ui-monospace, monospace',
    labelWeight: '500',
    // 740 igual que en la web: el eje de Alegreya va de 400 a 900, así que
    // el canvas no redondea el peso a un corte.
    titleWeight: '740',
    fontLoads: ['740 64px "Alegreya"', '400 32px "Chivo"', '700 32px "Chivo"', '500 24px "Chivo Mono"'],

    unit: { one: 'artículo', many: 'artículos' },
    baseTags: ['FestivalADAR', 'Asturias', 'MúsicaClásica', 'MedioRural'],
    ctaTitle: 'Léelo entero',
    ctaBody: 'Artículo completo en festivaladar.com · enlace en la bio',
    captionTail: 'Artículo completo en el enlace de la bio ↗',
    captionLead: 'Lo contamos entero aquí: ',
    newSlide: { title: 'Nuevo titular', body: 'Escribe aquí el texto de esta diapositiva.' },
    newQuote: { title: 'Cita', body: 'Una frase que resuma la idea.' },
    statusLabels: { publish: 'Publicado', draft: 'Borrador' },
    draftNote: 'Es un borrador: el enlace aún no existe. Publícalo antes de citar la URL.',
    reviewPath: 'src/data/revisiones.json',
    reviewLS: 'adar_revisiones_v1',
    cmsEditHref: '/admin/#/collections/blog_{lang}/entries/{slug}',
    redes: {
      ig: 'https://www.instagram.com/create/select/',
      fb: 'https://business.facebook.com/latest/posts/published_posts',
      li: 'https://www.linkedin.com/company/73443698/admin/page-posts/published/?share=true',
      tt: 'https://www.tiktok.com/tiktokstudio/upload',
    },
    calendarUsesPostDate: true,
  },

  // ── CreArtBox · Brand guidelines (creartbox.nyc/brand.html) ────────────
  // Cuatro superficies, tinta hueso en cinco pesos y un único ámbar por
  // pantalla. Nada redondeado, ni los botones.
  creartbox: {
    id: 'creartbox',
    org: 'CreArtBox',
    stamp: 'CREARTBOX',
    // 25 nov: que CreArtBox no se parezca a ADAR. Sus pegatinas van en un trapecio,
    // como la portada del cuadernillo de mano, y su «ámbar» va sobre sala.
    firma: 'trapecio',
    site: 'creartbox.nyc',
    logo: '/logos/creartbox.png',
    copyLang: 'en',
    // El panel va en claro, como el de ADAR: lo que distingue un kit del otro
    // es el logotipo fijo de la cabecera, no el color de fondo. Las imágenes
    // que se generan siguen siendo sala y hueso; eso no lo toca el tema.
    theme: 'light',
    radius: '0',

    ink: '#070706', // --sala
    paper: '#F2EFE8', // --papel
    accent: '#FFC403', // --senal
    onAccent: '#0B0705', // --sobre-senal
    overPhotoInk: '#F2EFE8', // --papel: su paleta no admite blanco puro
    sobreFoto: '#F2EFE8', // --papel
    sobreFotoMedio: '#C9C3B9', // --papel-medio
    sobreFotoDim: '#9C968C', // --papel-dim
    sobreFotoMudo: '#6B655D', // --papel-mudo: solo filetes e iconos, no texto
    filete: '#2B2825', // --filete
    // Una sola señal por pantalla: el filete ámbar. El titular va en papel.
    ctaInk: '#F2EFE8',
    // Estos cinco son solo del panel, no se dibujan: son la escala de la
    // marca leída sobre hueso en vez de sobre sala.
    inkSoft: '#3E3A36',
    muted: '#6F6962',
    line: '#DCD7CC',
    card: '#F8F6F1',
    stage: '#E7E3D9',

    // Su paleta no tiene superficie clara, así que las diapositivas de texto
    // usan --foso: se distinguen del fondo sin salirse de la marca.
    textBg: '#100F0E',
    textTitle: '#F2EFE8',
    textBody: '#C9C3B9',
    textFoot: '#9C968C',

    fontsHref: CREARTBOX_FONTS,
    display: '"Literata Display", "Literata", Georgia, serif',
    ui: '"Archivo", Helvetica, Arial, sans-serif',
    label: '"Archivo", Helvetica, Arial, sans-serif',
    labelWeight: '600',
    // Los titulares de brand.html van en 500, no en 600.
    titleWeight: '500',
    displayPin: { family: 'Literata Display', href: CREARTBOX_DISPLAY_PIN },
    displayTracking: -0.015,
    fontLoads: [
      '500 64px "Literata"',
      'italic 400 32px "Literata"',
      '400 32px "Archivo"',
      '600 32px "Archivo"',
      '700 32px "Archivo"',
    ],

    unit: { one: 'nota', many: 'notas' },
    baseTags: ['CreArtBox', 'ChamberMusic', 'NewYork', 'NewMusic'],
    ctaTitle: 'Read the release',
    ctaBody: 'Full press release at creartbox.nyc · link in bio',
    captionTail: 'Full release at the link in bio ↗',
    captionLead: 'The whole thing here: ',
    newSlide: { title: 'New heading', body: 'Write the text for this slide here.' },
    newQuote: { title: 'Quote', body: 'One sentence that carries the idea.' },
    statusLabels: { publish: 'Nota de prensa', draft: 'Borrador' },
    draftNote: 'Aún no está publicado: el enlace no existe todavía.',
    reviewPath: 'src/data/revisiones-creartbox.json',
    reviewLS: 'creartbox_revisiones_v1',
    cmsEditHref: '',
    redes: {
      ig: 'https://www.instagram.com/create/select/',
      fb: 'https://business.facebook.com/latest/posts/published_posts',
      li: 'https://www.linkedin.com/company/73443698/admin/page-posts/published/?share=true',
      tt: 'https://www.tiktok.com/tiktokstudio/upload',
    },
    calendarUsesPostDate: false,
  },
};

/** Los dos kits, para el selector que aparece en la cabecera de ambos. */
export const KITS = [
  { id: 'adar', label: 'Festival ADAR', href: '/kit-redes/' },
  { id: 'creartbox', label: 'CreArtBox', href: '/kit-redes-creartbox/' },
];

// ── Preparación del material de origen ───────────────────────────────────

/** Limpia marcas de markdown para poder pintar el texto en un canvas. */
export function clean(s: string): string {
  return s
    .replace(/!\[[^\]]*\]\([^)]*\)/g, '')
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
    .replace(/\*\*|__|\*|_|`/g, '')
    .replace(/^>\s*/gm, '')
    .replace(/\s+/g, ' ')
    .trim();
}

/** Recorta a un número de frases completas, sin pasarse de `maxChars`. */
export function sentences(text: string, maxChars: number): string {
  const parts = text.split(/(?<=[.!?…])\s+/);
  let out = '';
  for (const p of parts) {
    if (out && (out + ' ' + p).length > maxChars) break;
    out = out ? out + ' ' + p : p;
    if (out.length >= maxChars * 0.72) break;
  }
  if (!out) out = text.slice(0, maxChars);
  return out.trim();
}

/** Parte el cuerpo en secciones «## Titular» + su primer bloque de texto. */
function splitSections(raw: string): { h: string; p: string }[] {
  const out: { h: string; p: string[] }[] = [];
  let cur: { h: string; p: string[] } | null = null;
  for (const line of raw.split('\n')) {
    const m = line.match(/^##\s+(.*)/);
    if (m) {
      cur = { h: clean(m[1]), p: [] };
      out.push(cur);
    } else if (cur && line.trim() && !line.startsWith('#')) {
      cur.p.push(line.trim());
    }
  }
  return out
    .map((s) => ({ h: s.h, p: sentences(clean(s.p.join(' ')), 260) }))
    .filter((s) => s.h && s.p);
}

export interface KitSource {
  lang: string;
  slug: string;
  title: string;
  excerpt: string;
  image: string;
  status: string;
  date: string;
  tags: string[];
  /** Cuerpo en markdown; los «## » se convierten en diapositivas. */
  body: string;
  /** URL pública; si falta se compone con `urlBase`. */
  url?: string;
  /**
   * Qué es la pieza. `post`: hay un artículo detrás y el enlace lleva a él.
   * `social`: solo va a redes, el enlace lleva a la página de la que habla
   * (un concierto, una convocatoria) y no hay nada que publicar en la web.
   * Por defecto, `post`.
   */
  kind?: "post" | "social" | "entrevista";
  /**
   * Los tres de abajo no los usa el kit de ADAR: los lee la cola editorial
   * (repositorio editorial-cola), que publica desde este mismo material.
   */
  /** Cierre propio del pie, en lugar del `captionTail` de la marca. */
  cta?: string;
  /** Diseño de la portada. Si falta lo decide el tipo de post. */
  estilo?: string;
  /** El dato que dibuja el estilo «cifra»: el número manda en la imagen. */
  cifra?: { valor: string; rotulo?: string; pie: string; posicion?: 'arriba' | 'abajo' };
  /**
   * El pie escrito a mano. Cuando está, es el pie: no se compone nada a
   * partir del titular y la entradilla. Es para los posts que se escriben
   * como se habla, que son casi todos los que funcionan.
   */
  pie?: string;
  /** Qué material falta para poder publicarlo. La app lo avisa en la ficha. */
  falta?: string;
  /**
   * Fotos que se publican tal cual, sin pasar por el motor de dibujo. Para
   * los posts que no quieren diseño: una crónica, un viaje, un carrusel de
   * lo que pasó. Cuando están, el carrusel son ellas.
   */
  fotos?: string[];
  /** Las fotos van enteras, con su proporción, sin recortar a 4:5. */
  fotosEnteras?: boolean;
  /** Por qué este post y por qué ese día: se enseña en la app junto a los botones. */
  porque?: string;
  /** Landscape carousel (1.91:1): the cover is drawn wide and the photos keep their proportions. */
  apaisado?: boolean;
  /** Fotos tal cual detrás de la portada dibujada (ya en 4:5). */
  fotosExtra?: string[];
  /** Slug del artículo del blog que acompaña a la ficha (src/content/blog/es). */
  blog?: string;
  /** Cuántas diapositivas como mucho en el carrusel (por defecto 3). */
  diapositivas?: number;
  /** Pegatinas también en la portada del post de Instagram, no solo en la historia. */
  pegatinasMuro?: boolean;
  /** Diapositivas de texto con fondo ámbar y titular grande. */
  fondoAmbar?: boolean;
  /** Logo obligatorio de quien financia: en qué diapositivas y si va en la historia. */
  /** Sin la marca CreArtBox en la imagen (proyectos aparte). */
  sinMarca?: boolean;
  logo?: { src: string; srcOscuro?: string; diapositivas?: number[]; historia?: boolean };
  /** Cuentas de Instagram que van como colaboradoras (máximo 3). */
  colaboradores?: string[];
  /** Estilo por formato cuando uno no vale para todos, p. ej. { story: 'marco' }. */
  /** Encuadre por formato: { story: { x, y, zoom } }. */
  encuadres?: Partial<Record<'ig' | 'fb' | 'story', { x?: number; y?: number; zoom?: number }>>;
  estilos?: Partial<Record<'ig' | 'fb' | 'story', string>>;
  /** Antetítulo del panel ámbar del estilo «duo». P. ej. «Did you know?». */
  kicker?: string;
  /**
   * Dónde va. Sin poner nada, al muro y a historias. Con 'historia', solo a
   * historias: hay cosas que duran un día y no merecen sitio en la rejilla
   * del perfil, que es permanente.
   */
  formato?: 'historia';
  /**
   * Pegatinas de historia: van encima de la imagen y solo en 9:16. Dos como
   * mucho, que es lo que cabe sin tapar nada. `senal` la pinta en ámbar.
   */
  pegatinas?: { texto: string; senal?: boolean }[];
  /** Las líneas de datos del estilo «cartel»: fecha, hora, sitio, entradas. */
  cartel?: { lineas: string[] };
  /** El trapecio ámbar del estilo «programa», como en el cuadernillo. */
  trapecio?: { rotulo?: string; sub?: string; titulo?: string; pie?: string };
  /**
   * Encuadre a mano cuando el automático no acierta. `x` e `y` van de 0 a 1
   * y mueven el centro del recorte; `zoom` mayor que 1 se acerca.
   */
  encuadre?: { x?: number; y?: number; zoom?: number };
  /** Adorno sobre la foto del estilo «cielo». 'navidad': guirnalda de bombillas y nieve. */
  adorno?: 'navidad';
  /** Segunda línea, más pequeña y en cursiva, bajo el titular del estilo «cielo». */
  subtitulo?: string;
  /** Facebook en cuadrado (1080×1080) en vez de apaisado. */
  fbCuadrada?: boolean;
  /** El orden de la noche para el estilo «tabla». `cifra` es la duración. */
  tabla?: {
    rotulo?: string;
    filas: { quien: string; que: string; cifra: string }[];
    total?: { que: string; cifra: string };
  };
}

export interface KitPost extends Omit<KitSource, 'body' | 'url'> {
  url: string;
  slides: { type: string; title: string; body: string }[];
  /** Cuerpo en markdown, tal cual. El kit lo deja leer y editar. */
  body: string;
  plain: string;
  plainFull: string;
}

/** Convierte material de origen en la forma que consume el motor del kit. */
export function buildPost(src: KitSource, brand: KitBrand): KitPost {
  const raw = src.body.replace(/^---[\s\S]*?---\n/, '');
  const secs = splitSections(raw);

  const slides = [
    { type: 'cover', title: src.title, body: '' },
    ...secs.slice(0, 6).map((s) => ({ type: 'text', title: s.h, body: s.p })),
    { type: 'cta', title: brand.ctaTitle, body: brand.ctaBody },
  ];

  return {
    lang: src.lang,
    slug: src.slug,
    title: src.title,
    excerpt: src.excerpt,
    image: src.image,
    status: src.status,
    date: src.date,
    tags: src.tags,
    url: src.url || `https://${brand.site}/${src.lang}/blog/${src.slug}/`,
    kind: src.kind || "post",
    slides,
    body: raw.trim(),
    plain: clean(raw.replace(/^#{1,6}\s+/gm, '')).slice(0, 4000),
    plainFull: raw
      .replace(/^#{1,6}\s+/gm, '')
      .replace(/\*\*|__|`/g, '')
      .trim(),
  };
}

/** Publicados primero, y dentro de cada grupo lo más reciente arriba. */
export function sortPosts(posts: KitPost[]): KitPost[] {
  return posts.sort((a, b) =>
    a.status === b.status ? (b.date > a.date ? 1 : -1) : a.status === 'publish' ? -1 : 1
  );
}
