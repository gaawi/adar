// Textos de las páginas de participación. Viven aquí y no dentro de cada
// página porque los comparten el reparto (/participa/) y las cuatro páginas
// de público, y tener tres idiomas repetidos en dos sitios acaba mal.
import type { Lang } from './strings.ts';

export const EMAIL_ADAR = 'leiguardamusic@gmail.com';

export const PARTICIPA = {
  es: {
    title: 'Participa',
    eyebrow: 'Formas de entrar en ADAR',
    lede: 'Todas las convocatorias del festival, con su estado y su plazo. Si buscas la forma de trabajar con nosotros, empieza aquí.',
    intro1:
      'ADAR no tiene una única puerta. Se puede entrar proponiendo un concierto, pidiendo una residencia, cediendo un hórreo para que suene música dentro, o trayendo a tu festival a músicos de aquí. Cada vía tiene sus condiciones y su calendario.',
    quienEres: 'Quién eres',
    quienEresSub:
      'Cada público tiene su página, con sus convocatorias y sus condiciones. Elige la tuya.',
    verRuta: 'Ver convocatorias',
    volver: 'Todas las formas de participar',
    otrasVias: 'Si no eres a quien va dirigida esta página',

    trabajoH: 'Ofertas de trabajo',
    notaH: '¿Tu propuesta no encaja en ninguna?',
    notaP1: 'Si lo que quieres es proponer un concierto o un programa y no hay convocatoria abierta que te encaje, puedes escribirnos igualmente al buzón general.',
    notaP2: 'Está abierto todo el año y es gratuito. Lo leemos todo, pero somos pocos y llegan muchas: no podemos garantizar una respuesta individual ni los plazos de las convocatorias. Si tu proyecto encaja en alguna de las de abajo, por ahí tiene más recorrido.',
    notaCta: 'Cómo enviar una propuesta',
    colabH: 'Colaboraciones e intercambios',
    colabP1:
      'Este canal es para instituciones culturales, festivales, salas, agencias, patrocinadores y coproducciones.',
    colabP2:
      'El formato que mejor nos funciona y que casi nadie propone es el intercambio: un grupo viene a tocar a ADAR y, a cambio, músicos del festival tocan en tu sala, tu ciclo o tu festival. El viaje se reparte entre dos programaciones en vez de caer entero sobre una, y los dos abrimos circuito. Da igual dónde estéis.',
    colabP3: 'Escríbenos a',
    colabAsunto: 'con el asunto',
    colabSubject: 'COLABORACIÓN ADAR · Nombre de la entidad',
    colabNota:
      'El asunto no es un capricho: sirve para filtrar el correo y no perder nada entre lo demás.',

    trabajoP:
      'Vamos a necesitar contratar y preferimos tener antes a quién llamar. Por eso esto es una bolsa y no una oferta cerrada: déjanos tu trabajo ahora y, cuando salga un proyecto que encaje contigo, te escribimos.',
    trabajoP15:
      'Los contratos son temporales y por proyecto. La retribución y las fechas se fijan en cada contrato, y cuando haya un puesto concreto se publica aquí con sus condiciones.',
    trabajoP2:
      'Manda un correo a',
    trabajoAsunto: 'con el asunto',
    trabajoSubject: 'TRABAJAR EN ADAR · Perfil · Tu nombre',
    trabajoSubjectNota:
      'Cambia «Perfil» por una de estas cuatro palabras: Sonido, Vídeo, Producción o Desarrollo. Sirve para clasificarlas y que no se pierda ninguna.',
    trabajoQue: 'Cuéntanos en cuatro líneas quién eres, y añade:',
    trabajoLista: [
      'Enlaces a trabajos tuyos. Grabaciones, vídeos, proyectos producidos. Esto es lo primero que miramos.',
      'Currículum, si lo tienes a mano.',
      'Desde dónde te mueves y si puedes desplazarte a Asturias.',
      'Tu disponibilidad aproximada a lo largo del año.',
    ],

    archivoH: 'Convocatorias anteriores',
    archivoSub:
      'Cerradas. Las bases siguen publicadas para quien quiera ver cómo trabajamos.',
    archivoPub: 'Convocatorias anteriores de esta vía',

    dudasH: '¿Ninguna encaja?',
    dudasP: 'Escribe a',
    dudasP2:
      'y cuéntanos qué tienes en mente. Preferimos el correo al teléfono, y contestamos todo lo que podemos.',
  },

  en: {
    title: 'Take part',
    eyebrow: 'Ways into ADAR',
    lede: 'Every open call the festival runs, with its status and its deadline. If you are looking for a way to work with us, start here.',
    intro1:
      'ADAR does not have a single door. You can come in by proposing a concert, by asking for a residency, by lending an hórreo so that music can be played inside it, or by bringing musicians from here to your own festival. Each route has its own conditions and its own calendar.',
    quienEres: 'Who you are',
    quienEresSub:
      'Each audience has its own page, with its own calls and conditions. Pick yours.',
    verRuta: 'See the calls',
    volver: 'All the ways to take part',
    otrasVias: 'If this page is not addressed to you',

    trabajoH: 'Job openings',
    notaH: 'Does your proposal fit none of these?',
    notaP1: 'If you want to propose a concert or a programme and no open call fits, you can still write to our general inbox.',
    notaP2: 'It is open all year and free. We read everything, but there are few of us and a great many arrive: we cannot promise an individual reply or the timescales of the open calls. If your project fits one of the calls below, that route will take it further.',
    notaCta: 'How to submit a proposal',
    colabH: 'Partnerships and exchanges',
    colabP1:
      'This channel is for cultural institutions, festivals, venues, agencies, sponsors and co-productions.',
    colabP2:
      'The format that works best for us, and that almost nobody proposes, is the exchange: a group comes to play at ADAR and, in return, festival musicians play at your venue, your series or your festival. The travel is shared between two programmes instead of falling on one, and both of us open up our circuit. It does not matter where you are.',
    colabP3: 'Write to us at',
    colabAsunto: 'with the subject line',
    colabSubject: 'PARTNERSHIP ADAR · Name of the organisation',
    colabNota:
      'The subject line is not a whim: it lets us filter the inbox and lose nothing among everything else.',

    trabajoP:
      'We are going to need to hire, and we would rather already know who to call. That is why this is a talent pool and not a closed vacancy: send us your work now and, when a project comes up that fits you, we write to you.',
    trabajoP15:
      'Contracts are temporary and project-based. Pay and dates are set in each contract, and whenever there is a specific post it is published here with its conditions.',
    trabajoP2:
      'Send an email to',
    trabajoAsunto: 'with the subject line',
    trabajoSubject: 'WORKING AT ADAR · Profile · Your name',
    trabajoSubjectNota:
      'Replace “Profile” with one of these four words: Sound, Video, Production or Development. It lets us sort them and lose none.',
    trabajoQue: 'Tell us in four lines who you are, and add:',
    trabajoLista: [
      'Links to your work. Recordings, videos, projects you have produced. This is the first thing we look at.',
      'A CV, if you have one to hand.',
      'Where you are based and whether you can travel to Asturias.',
      'Roughly when you are available over the year.',
    ],

    archivoH: 'Past open calls',
    archivoSub:
      'Closed. The guidelines stay published for anyone who wants to see how we work.',
    archivoPub: 'Past calls on this route',

    dudasH: 'None of these fit?',
    dudasP: 'Write to',
    dudasP2:
      'and tell us what you have in mind. We prefer email to the telephone, and we answer everything we can.',
  },

  ast: {
    title: 'Participa',
    eyebrow: 'Formes d’entrar n’ADAR',
    lede: 'Toles convocatories del festival, col so estáu y el so plazu. Si busques la manera de trabayar con nós, entama equí.',
    intro1:
      'ADAR nun tien una sola puerta. Puede entrase proponiendo un conciertu, pidiendo una residencia, dexando un hórreu pa que suene música dientro, o llevando al to festival músicos d’equí. Cada vía tien les sos condiciones y el so calendariu.',
    quienEres: 'Quién yes',
    quienEresSub:
      'Cada públicu tien la so páxina, coles sos convocatories y les sos condiciones. Escueyi la tuya.',
    verRuta: 'Ver convocatories',
    volver: 'Toles formes de participar',
    otrasVias: 'Si nun yes a quien va dirixida esta páxina',

    trabajoH: 'Ofertes de trabayu',
    notaH: '¿La to propuesta nun encaxa en nenguna?',
    notaP1: 'Si lo que quies ye proponer un conciertu o un programa y nun hai convocatoria abierta que t’encaxe, puedes escribimos igualmente al buzón xeneral.',
    notaP2: 'Ta abiertu tol añu y ye de baldre. Lleémoslo too, pero somos pocos y lleguen munches: nun podemos garantizar una rempuesta individual nin los plazos de les convocatories. Si’l to proyeutu encaxa en dalguna de les d’abaxo, per ehí tien más recorríu.',
    notaCta: 'Cómo unviar una propuesta',
    colabH: 'Collaboraciones ya intercambios',
    colabP1:
      'Esti canal ye pa instituciones culturales, festivales, sales, axencies, patrocinadores y coproducciones.',
    colabP2:
      'El formatu que meyor mos funciona y que casi naide propón ye l’intercambiu: un grupu vien a tocar a ADAR y, a cambiu, músicos del festival toquen na to sala, nel to ciclu o nel to festival. El viaxe repártese ente dos programaciones en cuenta de cayer enteru sobre una, y los dos abrimos circuitu. Da igual ónde téis.',
    colabP3: 'Escríbimos a',
    colabAsunto: 'col asuntu',
    colabSubject: 'COLLABORACIÓN ADAR · Nome de la entidá',
    colabNota:
      'L’asuntu nun ye un capricho: val pa filtrar el corréu y nun perder nada ente lo demás.',

    trabajoP:
      'Vamos necesitar contratar y preferimos tener enantes a quién llamar. Por eso esto ye una bolsa y non una oferta zarrada: déxamos el to trabayu agora y, cuando salga un proyeutu qu’encaxe contigo, escribímoste.',
    trabajoP15:
      'Los contratos son temporales y por proyeutu. La retribución y les feches fíxense en cada contratu, y cuando haya un puestu concretu publícase equí coles sos condiciones.',
    trabajoP2:
      'Manda un corréu a',
    trabajoAsunto: 'col asuntu',
    trabajoSubject: 'TRABAYAR N’ADAR · Perfil · El to nome',
    trabajoSubjectNota:
      'Cambia «Perfil» por una d’estes cuatro pallabres: Soníu, Vídeu, Producción o Desarrollu. Val pa clasificales y que nun se pierda nenguna.',
    trabajoQue: 'Cuéntamos en cuatro llinies quién yes, y amiesta:',
    trabajoLista: [
      'Enllaces a trabayos tuyos. Grabaciones, vídeos, proyeutos producíos. Esto ye lo primero que miramos.',
      'Currículum, si lu tienes a mano.',
      'Dende ónde te mueves y si puedes desplazate a Asturies.',
      'La to disponibilidá averada a lo llargo del añu.',
    ],

    archivoH: 'Convocatories anteriores',
    archivoSub:
      'Zarraes. Les bases sigan publicaes pa quien quiera ver cómo trabayamos.',
    archivoPub: 'Convocatories anteriores d’esta vía',

    dudasH: '¿Nenguna encaxa?',
    dudasP: 'Escribi a',
    dudasP2:
      'y cuéntamos qué tienes na cabeza. Preferimos el corréu al teléfonu, y contestamos too lo que podemos.',
  },
} as const;

export function copyParticipa(lang: Lang) {
  return PARTICIPA[lang];
}

export function mailto(asunto: string): string {
  return `mailto:${EMAIL_ADAR}?subject=${encodeURIComponent(asunto)}`;
}
