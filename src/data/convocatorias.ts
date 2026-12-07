// Todas las formas de entrar en ADAR, en un solo sitio.
//
// Esta lista es la fuente de la página /participa/, del carril de
// «convocatorias abiertas» de la página de residencias y del archivo de
// convocatorias pasadas. Cuando se abre o se cierra una convocatoria se toca
// AQUÍ y solo aquí: la web entera se entera sola.
//
// Para abrir una convocatoria: cambiar `estado` a 'abierta' y poner `cierra`.
// Para cerrarla: `estado: 'cerrada'` y rellenar `resultado` si lo hay. No hace
// falta tocar ninguna página.

import type { Lang } from '../i18n/strings.ts';

/**
 * - `permanente`: se puede solicitar cualquier día del año.
 * - `abierta`: convocatoria con plazo, dentro de plazo.
 * - `proxima`: anunciada pero todavía no abierta.
 * - `cerrada`: pasó el plazo. Va al archivo.
 */
export type Estado = 'permanente' | 'abierta' | 'proxima' | 'cerrada';

/**
 * Para agrupar en la página: cada vía es de una familia. La familia es el
 * «de qué va esto», y es lo primero que mira quien llega: se entra a tocar,
 * a trabajar una temporada, a poner un hórreo, a programar juntos o a
 * trabajar en el equipo. El estado (abierta, próxima, cerrada) va después.
 */
export type Familia =
  | 'programacion'
  | 'residencias'
  | 'territorio'
  | 'colaboracion'
  | 'equipo';

/** Orden en que se presentan las familias y cómo se llaman. */
export const FAMILIAS: {
  id: Familia;
  titulo: Record<Lang, string>;
  sub: Record<Lang, string>;
}[] = [
  {
    id: 'programacion',
    titulo: {
      es: 'Tocar en el festival',
      en: 'Playing at the festival',
      ast: 'Tocar nel festival',
    },
    sub: {
      es: 'Para artistas y grupos que quieran estar en la programación.',
      en: 'For artists and groups who want to be in the programme.',
      ast: 'Pa artistes y grupos que quieran tar na programación.',
    },
  },
  {
    id: 'residencias',
    titulo: {
      es: 'Venir a trabajar en residencia',
      en: 'Coming to work in residence',
      ast: 'Venir a trabayar en residencia',
    },
    sub: {
      es: 'Tiempo y espacio en Leiguarda para crear, investigar y ensayar.',
      en: 'Time and space in Leiguarda to create, research and rehearse.',
      ast: 'Tiempu y espaciu en Lleiguarda pa crear, investigar y ensayar.',
    },
  },
  {
    id: 'territorio',
    titulo: {
      es: 'Poner tu espacio',
      en: 'Offering your space',
      ast: 'Poner el to espaciu',
    },
    sub: {
      es: 'Para quien tenga un hórreo, una panera o un lugar donde pueda sonar música.',
      en: 'For anyone with an hórreo, a panera or a place where music can be played.',
      ast: 'Pa quien tenga un hórreu, una panera o un llugar onde pueda sonar música.',
    },
  },
  {
    id: 'colaboracion',
    titulo: {
      es: 'Programar juntos',
      en: 'Programming together',
      ast: 'Programar xuntos',
    },
    sub: {
      es: 'Festivales, salas, instituciones, agencias y patrocinadores.',
      en: 'Festivals, venues, institutions, agencies and sponsors.',
      ast: 'Festivales, sales, instituciones, axencies y patrocinadores.',
    },
  },
  {
    id: 'equipo',
    titulo: {
      es: 'Ofertas de trabajo',
      en: 'Job openings',
      ast: 'Ofertes de trabayu',
    },
    sub: {
      es: 'Buscamos cuatro perfiles para contratar por proyecto. Sobre todo gente que venga de la música clásica.',
      en: 'We are looking for four profiles to hire on a project basis. Above all, people with a classical music background.',
      ast: 'Buscamos cuatro perfiles pa contratar por proyeutu. Sobre too xente que venga de la música clásica.',
    },
  },
];

/**
 * A quién va dirigido. Un artista y un programador de sala no buscan lo
 * mismo ni hablan el mismo idioma, así que cada público tiene su página y
 * /participa/ se queda como el reparto.
 *
 * `familias` dice qué secciones se llevan a cada página; entre todas cubren
 * las cinco, sin repetir ninguna.
 */
export const PUBLICOS: {
  slug: string;
  /** De qué familia toma el icono. */
  icono: Familia;
  familias: Familia[];
  titulo: Record<Lang, string>;
  /** «Eres…»: la línea de la tarjeta del reparto. */
  quien: Record<Lang, string>;
  lede: Record<Lang, string>;
}[] = [
  {
    slug: 'artistas',
    icono: 'programacion',
    familias: ['programacion', 'residencias'],
    titulo: { es: 'Artistas', en: 'Artists', ast: 'Artistes' },
    quien: {
      es: 'Músicos, ensembles, compositores, artistas visuales, danza, mánagers y agencias.',
      en: 'Musicians, ensembles, composers, visual artists, dance, managers and agencies.',
      ast: 'Músicos, ensembles, compositores, artistes visuales, danza, mánagers y axencies.',
    },
    lede: {
      es: 'Para tocar en el festival o para venir a trabajar una temporada en Leiguarda.',
      en: 'To play at the festival, or to come and work for a season in Leiguarda.',
      ast: 'Pa tocar nel festival o pa venir a trabayar una temporada en Lleiguarda.',
    },
  },
  {
    slug: 'salas',
    icono: 'colaboracion',
    familias: ['colaboracion'],
    titulo: {
      es: 'Salas, festivales e instituciones',
      en: 'Venues, festivals and institutions',
      ast: 'Sales, festivales ya instituciones',
    },
    quien: {
      es: 'Programadores, festivales, salas, instituciones culturales, agencias y patrocinadores.',
      en: 'Programmers, festivals, venues, cultural institutions, agencies and sponsors.',
      ast: 'Programadores, festivales, sales, instituciones culturales, axencies y patrocinadores.',
    },
    lede: {
      es: 'Para programar juntos: intercambios, coproducciones, residencias compartidas y patrocinio.',
      en: 'To programme together: exchanges, co-productions, shared residencies and sponsorship.',
      ast: 'Pa programar xuntos: intercambios, coproducciones, residencies compartíes y patrociniu.',
    },
  },
  {
    slug: 'espacios',
    icono: 'territorio',
    familias: ['territorio'],
    titulo: {
      es: 'Hórreos y espacios',
      en: 'Hórreos and spaces',
      ast: 'Hórreos y espacios',
    },
    quien: {
      es: 'Propietarios de hórreos, paneras y otros espacios de Asturias.',
      en: 'Owners of hórreos, paneras and other spaces in Asturias.',
      ast: 'Propietarios d’hórreos, paneres y otros espacios d’Asturies.',
    },
    lede: {
      es: 'Para que el festival suene dentro de un hórreo, una panera o un lugar con memoria.',
      en: 'So the festival can be played inside an hórreo, a panera or a place with memory.',
      ast: 'Pa que’l festival suene dientro d’un hórreu, una panera o un llugar con memoria.',
    },
  },
  {
    slug: 'equipo',
    icono: 'equipo',
    familias: ['equipo'],
    titulo: { es: 'Ofertas de trabajo', en: 'Job openings', ast: 'Ofertes de trabayu' },
    quien: {
      es: 'Sonido, vídeo, producción, booking, desarrollo y comunicación.',
      en: 'Sound, video, production, booking, development and communication.',
      ast: 'Soníu, vídeu, producción, booking, desarrollu y comunicación.',
    },
    lede: {
      es: 'Buscamos cuatro perfiles para contratar por proyecto. La bolsa está abierta todo el año.',
      en: 'We are looking for four profiles to hire on a project basis. The pool is open all year round.',
      ast: 'Buscamos cuatro perfiles pa contratar por proyeutu. La bolsa ta abierta tol añu.',
    },
  },
];

/** La página de cada público, por idioma. */
export function urlPublico(slug: string, lang: Lang): string {
  return `/${lang}/participa/${slug}/`;
}

/** En qué página vive una familia. */
export function publicoDeFamilia(familia: Familia) {
  return PUBLICOS.find((p) => p.familias.includes(familia));
}

export interface Convocatoria {
  id: string;
  familia: Familia;
  estado: Estado;
  /** Año o edición, para ordenar el archivo. */
  anio?: number;
  /**
   * Fecha de cierre en ISO. También en las cerradas: es lo que ordena el
   * archivo por fecha y lo que deja ver de un vistazo cuándo se cerró cada
   * edición.
   */
  cierraISO?: string;
  destacada?: boolean;
  titulo: Record<Lang, string>;
  /** Para quién es. Una línea, sin adornos. */
  paraQuien: Record<Lang, string>;
  /** Qué es, en dos o tres frases. */
  que: Record<Lang, string>;
  /** Cuándo: plazo, periodicidad o «se abre en…». */
  cuando: Record<Lang, string>;
  /** Dirección de la página con las bases. Vacío si todavía no hay. */
  href?: Partial<Record<Lang, string>>;
  /** Texto del enlace. Si falta, se usa uno genérico. */
  cta?: Record<Lang, string>;
  /** Solo en el archivo: cómo acabó. */
  resultado?: Record<Lang, string>;
  /**
   * Solo en las cerradas: el `id` de la convocatoria viva de la que esta fue
   * una edición. Así el histórico cuelga de la convocatoria a la que
   * pertenece en vez de vivir en un cajón aparte, y cada una enseña por
   * dónde ha pasado.
   *
   * Una cerrada sin `padre` no se pierde: sigue saliendo en el histórico
   * general de /participa/.
   */
  padre?: string;
  /** Rótulo corto para la lista de ediciones. Si falta se usa el título. */
  edicion?: Record<Lang, string>;
  /**
   * El plazo en dos o tres palabras, para la columna de la lista. `cuando`
   * es una frase y ahí no cabe; esto es lo que se lee de un vistazo.
   */
  plazo?: Record<Lang, string>;
  /**
   * La categoría, en su columna de la lista. Dice de un vistazo a qué va
   * cada convocatoria sin tener que leer el título: una oferta de trabajo
   * no se confunde con una convocatoria artística.
   */
  categoria?: Record<Lang, string>;
  /**
   * Quién la financia. Solo las que llevan dinero de fuera: el emblema de la
   * Unión Europea en una convocatoria suya no es decoración, es condición
   * del convenio.
   */
  financiadores?: { src: string; alt: string }[];
}

export const CONVOCATORIAS: Convocatoria[] = [
  // ── ABIERTAS TODO EL AÑO ─────────────────────────────────────────────
  {
    id: 'residencias-cofinanciadas',
    categoria: {
      es: 'Artistas',
      en: 'Artists',
      ast: 'Artistes',
    },
    plazo: {
      es: '15 de abril de 2027',
      en: '15 April 2027',
      ast: '15 d’abril de 2027',
    },
    familia: 'residencias',
    estado: 'abierta',
    destacada: true,
    cierraISO: '2027-04-15T23:59:00+02:00',
    titulo: {
      es: 'Residencias cofinanciadas',
      en: 'Co-funded residencies',
      ast: 'Residencies cofinanciaes',
    },
    paraQuien: {
      es: 'Artistas y grupos que quieran venir a trabajar por su cuenta.',
      en: 'Artists and groups who want to come and work on their own initiative.',
      ast: 'Artistes y grupos que quieran venir a trabayar pela so cuenta.',
    },
    que: {
      es: 'Casa, espacio de trabajo y de ensayo en Leiguarda durante el tiempo que necesites. ADAR subvenciona una parte del coste real de la estancia y el resto lo aporta el artista.',
      en: 'A house, a workspace and a rehearsal space in Leiguarda for as long as you need. ADAR subsidises part of the real cost of the stay and the artist covers the rest.',
      ast: 'Casa, espaciu de trabayu y d’ensayu en Lleiguarda pel tiempu que faiga falta. ADAR subvenciona una parte del costu real de la estancia y el restu apúrrelu l’artista.',
    },
    cuando: {
      es: 'Solicitud abierta todo el año.',
      en: 'Applications open all year round.',
      ast: 'Solicitú abierta tol añu.',
    },
    href: {
      es: '/es/residencias-artisticas-adar/#cofinanciadas',
      en: '/en/adar-artistic-residencies/#cofinanciadas',
      ast: '/ast/residencias-artisticas-adar-2/#cofinanciadas',
    },
    cta: {
      es: 'Ver condiciones',
      en: 'See conditions',
      ast: 'Ver condiciones',
    },
  },

  // ── PRÓXIMAS ─────────────────────────────────────────────────────────
  {
    id: 'adar-next',
    categoria: {
      es: 'Propuestas artísticas',
      en: 'Artistic proposals',
      ast: 'Propuestes artístiques',
    },
    plazo: {
      es: 'Cierra el 1 de marzo de 2027',
      en: 'Closes 1 March 2027',
      ast: 'Zarra el 1 de marzu de 2027',
    },
    familia: 'programacion',
    estado: 'proxima',
    destacada: true,
    cierraISO: '2027-03-01T23:59:00+01:00',
    titulo: { es: 'ADAR NEXT', en: 'ADAR NEXT', ast: 'ADAR NEXT' },
    paraQuien: {
      es: 'Artistas de cualquier disciplina, nacionalidad, edad y trayectoria.',
      en: 'Artists of any discipline, nationality, age and career stage.',
      ast: 'Artistes de cualquier disciplina, nacionalidá, edá y trayeutoria.',
    },
    que: {
      es: 'Convocatoria internacional con evaluación individual garantizada y honorarios para los proyectos seleccionados, que se presentan en la edición de verano del festival.',
      en: 'An international open call with guaranteed individual assessment and fees for the selected projects, which are presented at the festival’s summer edition.',
      ast: 'Convocatoria internacional con evaluación individual garantizada y honorarios pa los proyeutos escoyíos, que se presenten na edición de branu del festival.',
    },
    cuando: {
      es: 'La convocatoria se abre en diciembre de 2026.',
      en: 'The call opens in December 2026.',
      ast: 'La convocatoria ábrese en avientu de 2026.',
    },
    href: { es: '/es/adar-next/', en: '/en/adar-next/', ast: '/ast/adar-next/' },
    cta: {
      es: 'Conocer el proyecto',
      en: 'About the project',
      ast: 'Conocer el proyeutu',
    },
  },
  {
    id: 'residencias-financiadas',
    categoria: {
      es: 'Artistas',
      en: 'Artists',
      ast: 'Artistes',
    },
    plazo: {
      es: 'Sin convocatoria abierta',
      en: 'No open call',
      ast: 'Ensin convocatoria abierta',
    },
    familia: 'residencias',
    estado: 'proxima',
    titulo: {
      es: 'Residencias financiadas',
      en: 'Fully funded residencies',
      ast: 'Residencies financiaes',
    },
    paraQuien: {
      es: 'Artistas y grupos seleccionados por convocatoria o por invitación.',
      en: 'Artists and groups selected by open call or by invitation.',
      ast: 'Artistes y grupos escoyíos per convocatoria o per invitación.',
    },
    que: {
      es: 'ADAR cubre íntegramente el coste de la residencia. Se abren según la financiación disponible en cada momento, así que no hay un plazo permanente: la que estuvo abierta en 2026 fue la de Culture Moves Europe.',
      en: 'ADAR covers the full cost of the residency. These open according to the funding available at the time, so there is no standing deadline: the one open in 2026 was the Culture Moves Europe call.',
      ast: 'ADAR cubre dafechu’l costu de la residencia. Ábrense según el financiamientu disponible en cada momentu, asina que nun hai un plazu permanente: la qu’estuvo abierta en 2026 foi la de Culture Moves Europe.',
    },
    cuando: {
      es: 'Sin convocatoria abierta ahora mismo.',
      en: 'No open call at the moment.',
      ast: 'Ensin convocatoria abierta agora mesmo.',
    },
    href: {
      es: '/es/residencias-artisticas-adar/#financiadas',
      en: '/en/adar-artistic-residencies/#financiadas',
      ast: '/ast/residencias-artisticas-adar-2/#financiadas',
    },
    cta: { es: 'Cómo funcionan', en: 'How they work', ast: 'Cómo funcionen' },
  },
  {
    id: 'horreos',
    categoria: {
      es: 'Espacios y salas',
      en: 'Spaces and venues',
      ast: 'Espacios y sales',
    },
    plazo: {
      es: '1 de abril de 2027',
      en: '1 April 2027',
      ast: '1 d’abril de 2027',
    },
    familia: 'territorio',
    estado: 'abierta',
    cierraISO: '2027-04-01T23:59:00+02:00',
    anio: 2027,
    titulo: {
      es: 'Concurso de Hórreos y Paneras 2027',
      en: 'Hórreos and Paneras Competition 2027',
      ast: 'Concursu d’Hórreos y Paneres 2027',
    },
    paraQuien: {
      es: 'Propietarios de hórreos y paneras en Asturias.',
      en: 'Owners of hórreos and paneras in Asturias.',
      ast: 'Propietarios d’hórreos y paneres n’Asturies.',
    },
    que: {
      es: 'Cada año elegimos hórreos y paneras del Principado para celebrar en ellos conciertos gratuitos del festival. Cada espacio seleccionado recibe un premio de 300 € y figura en toda la comunicación del festival.',
      en: 'Every year we choose hórreos and paneras across Asturias to host free festival concerts. Each selected site receives a 300 € prize and appears in all the festival’s communication.',
      ast: 'Cada añu escoyemos hórreos y paneres del Principáu pa celebrar nellos conciertos de baldre del festival. Cada espaciu escoyíu recibe un premiu de 300 € y apaez en tola comunicación del festival.',
    },
    cuando: {
      es: 'Convocatoria anual. El plazo de esta edición termina el 1 de abril de 2027.',
      en: 'Annual competition. This edition closes on 1 April 2027.',
      ast: 'Convocatoria añal. El plazu d’esta edición acaba’l 1 d’abril de 2027.',
    },
    href: {
      es: '/es/concurso-de-horreos-y-paneras/',
      en: '/en/horreos-and-paneras-competition/',
      ast: '/ast/concursu-dhorreos-y-paneres/',
    },
    cta: { es: 'Ver las bases', en: 'See the rules', ast: 'Ver les bases' },
  },
  {
    id: 'equipo-sonido',
    categoria: {
      es: 'Oferta de trabajo',
      en: 'Job opening',
      ast: 'Oferta de trabayu',
    },
    plazo: {
      es: '1 de marzo de 2027',
      en: '1 March 2027',
      ast: '1 de marzu de 2027',
    },
    familia: 'equipo',
    // Bolsa, no vacante: está abierta todo el año y no lleva sueldo ni fechas
    // porque no es un puesto concreto. Cuando un proyecto necesite contratar,
    // esta misma entrada pasa a `abierta` con su `cierraISO`, se le añaden la
    // retribución y la duración, y sale sola en la portada con cuenta atrás.
    estado: 'abierta',
    cierraISO: '2027-03-01T23:59:00+01:00',
    titulo: {
      es: 'Sonido y grabación',
      en: 'Sound and recording',
      ast: 'Soníu y grabación',
    },
    paraQuien: {
      es: 'Técnicos de sonido y de grabación especializados en música clásica.',
      en: 'Sound and recording engineers specialised in classical music.',
      ast: 'Téunicos de soníu y de grabación especializaos en música clásica.',
    },
    que: {
      es: 'Refuerzo discreto y grabación multipista en hórreos, iglesias y palacios, espacios con acústica propia que no se tratan como una sala. Y la mezcla posterior. Es el perfil más específico: hay mucho técnico de directo y poco que sepa grabar un cuarteto de cuerda en una iglesia.',
      en: 'Discreet reinforcement and multitrack recording in hórreos, churches and palaces — spaces with an acoustic of their own that are not treated like a venue — and the mix afterwards. It is the most specific profile: there are plenty of live engineers and few who know how to record a string quartet in a church.',
      ast: 'Refuerzu discretu y grabación multipista n’hórreos, ilesies y palacios, espacios con acústica propia que nun se traten como una sala. Y la mezcla darréu. Ye’l perfil más específicu: hai munchu téunicu de direutu y pocu que sepa grabar un cuartetu de cuerda nuna ilesia.',
    },
    cuando: {
      es: 'Plazo hasta el 1 de marzo de 2027. Contratos temporales y por proyecto.',
      en: 'Deadline 1 March 2027. Temporary, project-based contracts.',
      ast: 'Plazu hasta’l 1 de marzu de 2027. Contratos temporales y por proyeutu.',
    },
    href: {
      es: '/es/participa/#candidatura',
      en: '/en/participa/#candidatura',
      ast: '/ast/participa/#candidatura',
    },
    cta: {
      es: 'Cómo mandar la candidatura',
      en: 'How to apply',
      ast: 'Cómo unviar la candidatura',
    },
  },
  {
    id: 'equipo-video',
    categoria: {
      es: 'Oferta de trabajo',
      en: 'Job opening',
      ast: 'Oferta de trabayu',
    },
    plazo: {
      es: '1 de marzo de 2027',
      en: '1 March 2027',
      ast: '1 de marzu de 2027',
    },
    familia: 'equipo',
    // Bolsa, no vacante: está abierta todo el año y no lleva sueldo ni fechas
    // porque no es un puesto concreto. Cuando un proyecto necesite contratar,
    // esta misma entrada pasa a `abierta` con su `cierraISO`, se le añaden la
    // retribución y la duración, y sale sola en la portada con cuenta atrás.
    estado: 'abierta',
    cierraISO: '2027-03-01T23:59:00+01:00',
    titulo: {
      es: 'Vídeo e imagen',
      en: 'Video and image',
      ast: 'Vídeu ya imaxe',
    },
    paraQuien: {
      es: 'Cámaras, editores y fotógrafos con oído para la música.',
      en: 'Camera operators, editors and photographers with an ear for music.',
      ast: 'Cámares, editores y fotógrafos con oyíu pa la música.',
    },
    que: {
      es: 'Documentar conciertos, residencias y el territorio. Saber dónde ponerse sin molestar mientras suena la música, y que un movimiento de cámara vaya con la frase musical y no contra ella. De ahí sale el archivo audiovisual del festival.',
      en: 'Documenting concerts, residencies and the territory. Knowing where to stand without getting in the way while the music is playing, and moving the camera with the musical phrase rather than against it. This is where the festival’s audiovisual archive comes from.',
      ast: 'Documentar conciertos, residencies y el territoriu. Saber ónde ponese ensin molestar mientres suena la música, y qu’un movimientu de cámara vaya cola frase musical y non escontra ella. D’ehí sal l’archivu audiovisual del festival.',
    },
    cuando: {
      es: 'Plazo hasta el 1 de marzo de 2027. Contratos temporales y por proyecto.',
      en: 'Deadline 1 March 2027. Temporary, project-based contracts.',
      ast: 'Plazu hasta’l 1 de marzu de 2027. Contratos temporales y por proyeutu.',
    },
    href: {
      es: '/es/participa/#candidatura',
      en: '/en/participa/#candidatura',
      ast: '/ast/participa/#candidatura',
    },
    cta: {
      es: 'Cómo mandar la candidatura',
      en: 'How to apply',
      ast: 'Cómo unviar la candidatura',
    },
  },
  {
    id: 'equipo-produccion',
    categoria: {
      es: 'Oferta de trabajo',
      en: 'Job opening',
      ast: 'Oferta de trabayu',
    },
    plazo: {
      es: '1 de marzo de 2027',
      en: '1 March 2027',
      ast: '1 de marzu de 2027',
    },
    familia: 'equipo',
    // Bolsa, no vacante: está abierta todo el año y no lleva sueldo ni fechas
    // porque no es un puesto concreto. Cuando un proyecto necesite contratar,
    // esta misma entrada pasa a `abierta` con su `cierraISO`, se le añaden la
    // retribución y la duración, y sale sola en la portada con cuenta atrás.
    estado: 'abierta',
    cierraISO: '2027-03-01T23:59:00+01:00',
    titulo: {
      es: 'Producción',
      en: 'Production',
      ast: 'Producción',
    },
    paraQuien: {
      es: 'Asistentes de producción que vengan de la música clásica.',
      en: 'Production assistants with a classical music background.',
      ast: 'Asistentes de producción que vengan de la música clásica.',
    },
    que: {
      es: 'Logística de artistas y sedes, montaje, necesidades técnicas y acompañamiento de las residencias en Leiguarda. Saber leer un rider y entender qué necesita un pianista o un ensemble ahorra la mitad de los problemas del día del concierto.',
      en: 'Logistics for artists and venues, get-in, technical needs and supporting the residencies in Leiguarda. Being able to read a rider and understand what a pianist or an ensemble needs saves half the problems on the day of the concert.',
      ast: 'Loxística d’artistes y sedes, montaxe, necesidaes téuniques y acompañamientu de les residencies en Lleiguarda. Saber lleer un rider y entender qué necesita un pianista o un ensemble aforra la metá de los problemes del día del conciertu.',
    },
    cuando: {
      es: 'Plazo hasta el 1 de marzo de 2027. Contratos temporales y por proyecto.',
      en: 'Deadline 1 March 2027. Temporary, project-based contracts.',
      ast: 'Plazu hasta’l 1 de marzu de 2027. Contratos temporales y por proyeutu.',
    },
    href: {
      es: '/es/participa/#candidatura',
      en: '/en/participa/#candidatura',
      ast: '/ast/participa/#candidatura',
    },
    cta: {
      es: 'Cómo mandar la candidatura',
      en: 'How to apply',
      ast: 'Cómo unviar la candidatura',
    },
  },
  {
    id: 'equipo-desarrollo',
    categoria: {
      es: 'Oferta de trabajo',
      en: 'Job opening',
      ast: 'Oferta de trabayu',
    },
    plazo: {
      es: '1 de marzo de 2027',
      en: '1 March 2027',
      ast: '1 de marzu de 2027',
    },
    familia: 'equipo',
    // Bolsa, no vacante: está abierta todo el año y no lleva sueldo ni fechas
    // porque no es un puesto concreto. Cuando un proyecto necesite contratar,
    // esta misma entrada pasa a `abierta` con su `cierraISO`, se le añaden la
    // retribución y la duración, y sale sola en la portada con cuenta atrás.
    estado: 'abierta',
    cierraISO: '2027-03-01T23:59:00+01:00',
    titulo: {
      es: 'Desarrollo, booking y comunicación',
      en: 'Development, booking and communication',
      ast: 'Desarrollu, booking y comunicación',
    },
    paraQuien: {
      es: 'Booking, captación de patrocinadores, ayudas, comunicación y marketing.',
      en: 'Booking, sponsorship, grants, communication and marketing.',
      ast: 'Booking, captación de patrocinadores, ayudes, comunicación y marketing.',
    },
    que: {
      es: 'Contratación artística e intercambios con otros festivales, búsqueda de patrocinadores y de ayudas, y comunicación del festival durante todo el año. Es el perfil de crecimiento: el que tiene que hacer que ADAR dé el siguiente paso.',
      en: 'Artistic booking and exchanges with other festivals, finding sponsors and grants, and the festival’s communication throughout the year. This is the growth profile: the one meant to take ADAR to its next step.',
      ast: 'Contratación artística ya intercambios con otros festivales, gueta de patrocinadores y d’ayudes, y comunicación del festival a lo llargo de tol añu. Ye’l perfil de crecimientu: el que tien de facer qu’ADAR dea’l pasu siguiente.',
    },
    cuando: {
      es: 'Plazo hasta el 1 de marzo de 2027. Contratos temporales y por proyecto.',
      en: 'Deadline 1 March 2027. Temporary, project-based contracts.',
      ast: 'Plazu hasta’l 1 de marzu de 2027. Contratos temporales y por proyeutu.',
    },
    href: {
      es: '/es/participa/#candidatura',
      en: '/en/participa/#candidatura',
      ast: '/ast/participa/#candidatura',
    },
    cta: {
      es: 'Cómo mandar la candidatura',
      en: 'How to apply',
      ast: 'Cómo unviar la candidatura',
    },
  },

  {
    id: 'horreos-2026',
    categoria: {
      es: 'Espacios y salas',
      en: 'Spaces and venues',
      ast: 'Espacios y sales',
    },
    cierraISO: '2026-07-25T23:59:00+02:00',
    familia: 'territorio',
    estado: 'cerrada',
    anio: 2026,
    padre: 'horreos',
    edicion: {
      es: '2026 · VI edición',
      en: '2026 · 6th edition',
      ast: '2026 · VI edición',
    },
    plazo: {
      es: 'Cerró el 25 de julio de 2026',
      en: 'Closed 25 July 2026',
      ast: 'Zarró’l 25 de xunetu de 2026',
    },
    titulo: {
      es: 'Concurso de Hórreos y Paneras 2026',
      en: 'Hórreos and Paneras Competition 2026',
      ast: 'Concursu d’Hórreos y Paneres 2026',
    },
    paraQuien: {
      es: 'Propietarios de hórreos y paneras en Asturias.',
      en: 'Owners of hórreos and paneras in Asturias.',
      ast: 'Propietarios d’hórreos y paneres n’Asturies.',
    },
    que: {
      es: 'Edición de 2026, abierta del 16 de junio al 25 de julio. Los espacios elegidos acogieron conciertos del festival en agosto, con entrada libre.',
      en: 'The 2026 edition, open from 16 June to 25 July. The chosen sites hosted free festival concerts in August.',
      ast: 'Edición de 2026, abierta del 16 de xunu al 25 de xunetu. Los espacios escoyíos acoyeron conciertos del festival n’agostu, con entrada llibre.',
    },
    cuando: {
      es: 'Cerró el 25 de julio de 2026. Ganadores publicados el 1 de agosto.',
      en: 'Closed on 25 July 2026. Winners announced on 1 August.',
      ast: 'Zarró’l 25 de xunetu de 2026. Ganadores publicaos el 1 d’agostu.',
    },
    href: {
      es: '/es/concurso-de-horreos-y-paneras/',
      en: '/en/horreos-and-paneras-competition/',
      ast: '/ast/concursu-dhorreos-y-paneres/',
    },
    cta: { es: 'Ver las bases', en: 'See the rules', ast: 'Ver les bases' },
  },

  {
    // Edición documentada por sus dos espacios ganadores. La fecha de cierre
    // NO está recogida en ningún sitio: se reconstruye con el mismo día y
    // mes que la convocatoria vigente, por decisión suya del 7 de diciembre
    // de 2026, para que el archivo quede completo y ordenado por año. Si
    // aparece la fecha real, se cambia aquí y ya está.
    id: 'horreos-2025',
    categoria: {
      es: 'Espacios y salas',
      en: 'Spaces and venues',
      ast: 'Espacios y sales',
    },
    familia: 'territorio',
    estado: 'cerrada',
    anio: 2025,
    cierraISO: '2025-04-01T23:59:00+02:00',
    padre: 'horreos',
    edicion: {
      es: '2025 · Las Regueras y Gozón',
      en: '2025 · Las Regueras and Gozón',
      ast: '2025 · Les Regueres y Gozón',
    },
    plazo: {
      es: 'Cerró el 1 de abril de 2025',
      en: 'Closed 1 April 2025',
      ast: 'Zarró’l 1 d’abril de 2025',
    },
    titulo: {
      es: 'Concurso de Hórreos y Paneras 2025',
      en: 'Hórreos and Paneras Competition 2025',
      ast: 'Concursu d’Hórreos y Paneres 2025',
    },
    paraQuien: {
      es: 'Propietarios de hórreos y paneras en Asturias.',
      en: 'Owners of hórreos and paneras in Asturias.',
      ast: 'Propietarios d’hórreos y paneres n’Asturies.',
    },
    que: {
      es: 'Se eligieron dos espacios: la casería de Paz Mesa y Xandru González, en Las Regueras, y Susacasa Agrocultural, en Gozón. Los dos acogieron micro-conciertos del festival en agosto de 2025.',
      en: 'Two sites were chosen: the Paz Mesa and Xandru González farmstead in Las Regueras, and Susacasa Agrocultural in Gozón. Both hosted festival micro-concerts in August 2025.',
      ast: 'Escoyéronse dos espacios: la casería de Paz Mesa y Xandru González, en Les Regueres, y Susacasa Agrocultural, en Gozón. Los dos acoyeron micro-conciertos del festival n’agostu de 2025.',
    },
    cuando: {
      es: 'Edición de 2025, ya cerrada.',
      en: 'The 2025 edition, now closed.',
      ast: 'Edición de 2025, yá zarrada.',
    },
    href: {
      es: '/es/concurso-de-horreos-y-paneras/',
      en: '/en/horreos-and-paneras-competition/',
      ast: '/ast/concursu-dhorreos-y-paneres/',
    },
    cta: { es: 'Ver las bases', en: 'See the rules', ast: 'Ver les bases' },
  },
  {
    // La primera edición, según la propia página del concurso. Misma nota
    // que la de 2025 sobre la fecha.
    id: 'horreos-2023',
    categoria: {
      es: 'Espacios y salas',
      en: 'Spaces and venues',
      ast: 'Espacios y sales',
    },
    familia: 'territorio',
    estado: 'cerrada',
    anio: 2023,
    cierraISO: '2023-04-01T23:59:00+02:00',
    padre: 'horreos',
    edicion: {
      es: '2023 · primera edición',
      en: '2023 · first edition',
      ast: '2023 · primera edición',
    },
    plazo: {
      es: 'Cerró el 1 de abril de 2023',
      en: 'Closed 1 April 2023',
      ast: 'Zarró’l 1 d’abril de 2023',
    },
    titulo: {
      es: 'Concurso de Hórreos y Paneras 2023',
      en: 'Hórreos and Paneras Competition 2023',
      ast: 'Concursu d’Hórreos y Paneres 2023',
    },
    paraQuien: {
      es: 'Propietarios de hórreos y paneras en Asturias.',
      en: 'Owners of hórreos and paneras in Asturias.',
      ast: 'Propietarios d’hórreos y paneres n’Asturies.',
    },
    que: {
      es: 'La primera edición del concurso. El espacio elegido fue la Panera Casantos, en Leiguarda, donde se celebró un micro-concierto del festival.',
      en: 'The first edition of the competition. The chosen site was Panera Casantos, in Leiguarda, where a festival micro-concert was held.',
      ast: 'La primera edición del concursu. L’espaciu escoyíu foi la Panera Casantos, en Lleiguarda, onde se celebró un micro-conciertu del festival.',
    },
    cuando: {
      es: 'Primera edición, ya cerrada.',
      en: 'First edition, now closed.',
      ast: 'Primera edición, yá zarrada.',
    },
    href: {
      es: '/es/concurso-de-horreos-y-paneras/',
      en: '/en/horreos-and-paneras-competition/',
      ast: '/ast/concursu-dhorreos-y-paneres/',
    },
    cta: { es: 'Ver las bases', en: 'See the rules', ast: 'Ver les bases' },
  },

  {
    // Edición confirmada por él el 7 de diciembre de 2026. La fecha de
    // cierre no está documentada: lleva el mismo día y mes que la vigente,
    // igual que las de 2025 y 2023.
    id: 'horreos-2024',
    categoria: {
      es: 'Espacios y salas',
      en: 'Spaces and venues',
      ast: 'Espacios y sales',
    },
    familia: 'territorio',
    estado: 'cerrada',
    anio: 2024,
    cierraISO: '2024-04-01T23:59:00+02:00',
    padre: 'horreos',
    edicion: {
      es: '2024',
      en: '2024',
      ast: '2024',
    },
    plazo: {
      es: 'Cerró el 1 de abril de 2024',
      en: 'Closed 1 April 2024',
      ast: 'Zarró’l 1 d’abril de 2024',
    },
    titulo: {
      es: 'Concurso de Hórreos y Paneras 2024',
      en: 'Hórreos and Paneras Competition 2024',
      ast: 'Concursu d’Hórreos y Paneres 2024',
    },
    paraQuien: {
      es: 'Propietarios de hórreos y paneras en Asturias.',
      en: 'Owners of hórreos and paneras in Asturias.',
      ast: 'Propietarios d’hórreos y paneres n’Asturies.',
    },
    que: {
      es: 'Edición de 2024 del concurso. Los espacios elegidos acogieron conciertos del festival en agosto, con entrada libre.',
      en: 'The 2024 edition of the competition. The chosen sites hosted free festival concerts in August.',
      ast: 'Edición de 2024 del concursu. Los espacios escoyíos acoyeron conciertos del festival n’agostu, con entrada llibre.',
    },
    cuando: {
      es: 'Edición de 2024, ya cerrada.',
      en: 'The 2024 edition, now closed.',
      ast: 'Edición de 2024, yá zarrada.',
    },
    href: {
      es: '/es/concurso-de-horreos-y-paneras/',
      en: '/en/horreos-and-paneras-competition/',
      ast: '/ast/concursu-dhorreos-y-paneres/',
    },
    cta: { es: 'Ver las bases', en: 'See the rules', ast: 'Ver les bases' },
  },
  {
    // Igual: edición confirmada por él, fecha reconstruida con el mismo día
    // y mes que la de 2026, que sí está documentada (15 de abril).
    id: 'compositor-residente-2025',
    categoria: { es: 'Artistas', en: 'Artists', ast: 'Artistes' },
    familia: 'residencias',
    estado: 'cerrada',
    anio: 2025,
    cierraISO: '2025-04-15T23:59:00+02:00',
    padre: 'residencias-financiadas',
    edicion: {
      es: '2025 · Compositor/a en residencia',
      en: '2025 · Composer in residence',
      ast: '2025 · Compositor/a en residencia',
    },
    plazo: {
      es: 'Cerró el 15 de abril de 2025',
      en: 'Closed 15 April 2025',
      ast: 'Zarró’l 15 d’abril de 2025',
    },
    titulo: {
      es: 'Compositor/a en residencia · ADAR 2025',
      en: 'Composer in residence · ADAR 2025',
      ast: 'Compositor/a en residencia · ADAR 2025',
    },
    paraQuien: {
      es: 'Compositores de cualquier procedencia y trayectoria.',
      en: 'Composers of any background and career stage.',
      ast: 'Compositores de cualquier procedencia y trayeutoria.',
    },
    que: {
      es: 'Edición de 2025 de la residencia de composición, con estreno de obra nueva durante el festival.',
      en: 'The 2025 edition of the composition residency, with a new work premiered during the festival.',
      ast: 'Edición de 2025 de la residencia de composición, con estrenu d’obra nueva demientres el festival.',
    },
    cuando: {
      es: 'Edición de 2025, ya cerrada.',
      en: 'The 2025 edition, now closed.',
      ast: 'Edición de 2025, yá zarrada.',
    },
    href: {
      es: '/es/compositor-residente/',
      en: '/en/festival-adar-2026-composer-in-residence-open-call/',
      ast: '/ast/compositor-en-residencia/',
    },
    cta: { es: 'Ver las bases', en: 'See the call', ast: 'Ver les bases' },
  },

  // ── ARCHIVO ──────────────────────────────────────────────────────────
  {
    id: 'residencias-cme-2026-27',
    categoria: {
      es: 'Artistas',
      en: 'Artists',
      ast: 'Artistes',
    },
    cierraISO: '2026-09-28T23:59:00+02:00',
    financiadores: [
      {
        src: '/logos/ue-goethe.webp',
        alt: 'Financiado por la Unión Europea · Goethe-Institut',
      },
    ],
    plazo: {
      es: 'Cerró el 28 de septiembre de 2026',
      en: 'Closed 28 September 2026',
      ast: 'Zarró’l 28 de setiembre de 2026',
    },
    familia: 'residencias',
    estado: 'cerrada',
    anio: 2026,
    padre: 'residencias-financiadas',
    edicion: {
      es: '2026–27 · con Culture Moves Europe',
      en: '2026–27 · with Culture Moves Europe',
      ast: '2026–27 · con Culture Moves Europe',
    },
    titulo: {
      es: 'Residencia artística · Convocatoria 2026–27',
      en: 'Artist residency · 2026–27 open call',
      ast: 'Residencia artística · Convocatoria 2026–27',
    },
    paraQuien: {
      es: 'Grupos de 4 o 5 artistas y profesionales de la cultura residentes en Europa.',
      en: 'Groups of 4 or 5 artists and cultural professionals based in Europe.',
      ast: 'Grupos de 4 o 5 artistes y profesionales de la cultura residentes n’Europa.',
    },
    que: {
      es: 'Residencia financiada de 21 a 30 días en Leiguarda, con alojamiento, 30 €/día y ayuda de viaje, con el apoyo de Culture Moves Europe.',
      en: 'A funded residency of 21 to 30 days in Leiguarda, with accommodation, 30 €/day and a travel grant, supported by Culture Moves Europe.',
      ast: 'Residencia financiada de 21 a 30 díes en Lleiguarda, con agospiamientu, 30 €/día y ayuda de viaxe, col sofitu de Culture Moves Europe.',
    },
    cuando: {
      es: 'Cerró el 28 de septiembre de 2026.',
      en: 'Closed on 28 September 2026.',
      ast: 'Zarró’l 28 de setiembre de 2026.',
    },
    href: {
      es: '/es/convocatoria-residencias-2026-27/',
      en: '/en/artist-residency-open-call-2026-27/',
      ast: '/es/convocatoria-residencias-2026-27/',
    },
    cta: { es: 'Ver las bases', en: 'See the call', ast: 'Ver les bases' },
  },
  {
    id: 'compositor-residente-2026',
    categoria: {
      es: 'Artistas',
      en: 'Artists',
      ast: 'Artistes',
    },
    cierraISO: '2026-04-15T23:59:00+02:00',
    plazo: {
      es: 'Cerró el 15 de abril de 2026',
      en: 'Closed 15 April 2026',
      ast: 'Zarró’l 15 d’abril de 2026',
    },
    familia: 'residencias',
    estado: 'cerrada',
    anio: 2026,
    padre: 'residencias-financiadas',
    edicion: {
      es: '2026 · Compositor/a en residencia',
      en: '2026 · Composer in residence',
      ast: '2026 · Compositor/a en residencia',
    },
    titulo: {
      es: 'Compositor/a en residencia · ADAR 2026',
      en: 'Composer in residence · ADAR 2026',
      ast: 'Compositor/a en residencia · ADAR 2026',
    },
    paraQuien: {
      es: 'Compositores de cualquier procedencia y trayectoria.',
      en: 'Composers of any background and career stage.',
      ast: 'Compositores de cualquier procedencia y trayeutoria.',
    },
    que: {
      es: 'Residencia de composición en formato flexible —presencial, híbrido o virtual— con estreno durante el festival.',
      en: 'A composition residency in a flexible format — in person, hybrid or remote — premiered during the festival.',
      ast: 'Residencia de composición en formatu flexible —presencial, híbridu o virtual— con estrenu demientres el festival.',
    },
    cuando: {
      es: 'Convocatoria de la edición 2026, ya cerrada.',
      en: 'Call for the 2026 edition, now closed.',
      ast: 'Convocatoria de la edición 2026, yá zarrada.',
    },
    href: {
      es: '/es/compositor-residente/',
      en: '/en/festival-adar-2026-composer-in-residence-open-call/',
      ast: '/ast/compositor-en-residencia/',
    },
    cta: { es: 'Ver las bases', en: 'See the call', ast: 'Ver les bases' },
  },
];

// ── Utilidades ─────────────────────────────────────────────────────────

const ORDEN: Record<Estado, number> = { abierta: 0, permanente: 1, proxima: 2, cerrada: 3 };

export function porEstado(...estados: Estado[]): Convocatoria[] {
  return CONVOCATORIAS.filter((c) => estados.includes(c.estado)).sort((a, b) => {
    const d = ORDEN[a.estado] - ORDEN[b.estado];
    if (d) return d;
    // Dentro del mismo estado, primero las destacadas.
    return Number(!!b.destacada) - Number(!!a.destacada);
  });
}

/** Las ediciones pasadas de una convocatoria, de la más reciente atrás. */
export function ediciones(id: string): Convocatoria[] {
  return CONVOCATORIAS.filter((c) => c.padre === id).sort(
    (a, b) => (b.anio ?? 0) - (a.anio ?? 0),
  );
}

/** Cerradas que no son edición de ninguna convocatoria viva. */
export function huerfanas(): Convocatoria[] {
  return CONVOCATORIAS.filter((c) => c.estado === 'cerrada' && !c.padre).sort(
    (a, b) => (b.anio ?? 0) - (a.anio ?? 0),
  );
}

export function archivo(): Convocatoria[] {
  return CONVOCATORIAS.filter((c) => c.estado === 'cerrada').sort(
    (a, b) => (b.anio ?? 0) - (a.anio ?? 0),
  );
}

export function deFamilia(familia: Familia, ...estados: Estado[]): Convocatoria[] {
  const base = estados.length ? porEstado(...estados) : CONVOCATORIAS;
  return base.filter((c) => c.familia === familia);
}

/** Rótulo del estado, para la etiqueta de color de cada tarjeta. */
export const ETIQUETA: Record<Estado, Record<Lang, string>> = {
  permanente: { es: 'Abierta todo el año', en: 'Open all year', ast: 'Abierta tol añu' },
  abierta: { es: 'Convocatoria abierta', en: 'Open call', ast: 'Convocatoria abierta' },
  proxima: { es: 'Próximamente', en: 'Coming soon', ast: 'Próximamente' },
  cerrada: { es: 'Cerrada', en: 'Closed', ast: 'Zarrada' },
};

/** Días que quedan para el cierre, o null si no aplica. */
export function diasRestantes(c: Convocatoria, hoy = new Date()): number | null {
  if (c.estado === 'cerrada' || !c.cierraISO) return null;
  const ms = new Date(c.cierraISO).getTime() - hoy.getTime();
  return Math.ceil(ms / 86400000);
}
