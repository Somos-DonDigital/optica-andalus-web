/**
 * Textos de las páginas en los cuatro idiomas.
 * Frases de marca tomadas de las aplicaciones: «Verás qué bien», «Tu óptica familiar, más cercana»,
 * «Tu próxima cita. A la vista.», «Elige el día y la hora que mejor te vengan», «¡Nos vemos pronto!».
 */
import type { Idioma } from './i18n';

export const TEXTOS = {
  es: {
    meta: {
      inicio: 'Óptica Andalus, tu óptica familiar en Barbate (Cádiz). Examen visual, lentes de contacto, tonometría, biomicroscopía y retinografía. Pide tu cita online.',
      nosotros: 'Óptica Andalus es la óptica de la familia Mesa en Barbate. Conoce al equipo.',
      contacto: 'Teléfono, correo, dirección y cita online de Óptica Andalus, en C/ Pío XII, 13, Barbate (Cádiz).',
    },
    inicio: {
      eb: 'Óptica y optometría · Barbate',
      h1: ['Verás', 'qué bien.'],
      p: 'Tu óptica familiar, más cercana. Revisamos tu vista, adaptamos tus lentillas y te ayudamos a elegir tus gafas.',
      verServicios: 'Ver servicios',
      widgetCita: { t: 'Cita online', p: 'Elige el día y la hora que mejor te vengan.' },
      widgetTel: 'Llámanos',
      bajar: 'Descubre',
      cinta: ['Verás qué bien', 'Tu óptica familiar', 'Barbate', '¡Nos vemos pronto!'],
      intro: { eb: 'Óptica Andalus', h2: ['Cuidamos tu vista', 'como la de nuestra familia.'], lead: 'Al frente está Almudena Mesa, diplomada en Óptica y Optometría. Todas las revisiones las hace ella.', cta: 'Conócenos' },
      servicios: { eb: 'Cartera de servicios', h2: ['Todo lo que tu vista', 'necesita, aquí.'], lead: 'Revisiones, pruebas y adaptaciones para conocer tus ojos y cuidarlos de una visita a la siguiente.' },
      cita: {
        eb: 'Cita online',
        h2: ['Tu próxima cita.', 'A la vista.'],
        pasos: [
          { t: 'Entra', p: 'En citas.opticaandalus.com o escanea el código QR de la tienda.' },
          { t: 'Elige', p: 'El día y la hora que mejor te vengan.' },
          { t: 'Ven', p: 'Te esperamos en C/ Pío XII, 13. ¡Nos vemos pronto!' },
        ],
      },
      detalle: { eb: 'Óptica Andalus', h2: ['Hasta el último', 'detalle.'], lead: 'Nuestra imagen te acompaña, del mostrador a la funda de tus gafas.' },
      visita: { eb: 'Ven a vernos', h2: ['Te esperamos', 'en Barbate.'], lead: 'En la calle Pío XII, 13, en Barbate.' },
    },
    nosotros: {
      eb: 'Nosotros',
      h1: ['Una óptica de familia,', 'en Barbate.'],
      lead: 'Óptica Andalus es la óptica de la familia Mesa. Rafael Mesa es el titular y su hija, Almudena Mesa Mateo, diplomada en Óptica y Optometría, es la directora técnica.',
      equipo: { eb: 'Equipo', h2: ['Las personas', 'que te atienden.'] },
      asi: {
        eb: 'Así trabajamos',
        h2: ['Cerca,', 'y con calma.'],
        items: [
          { t: 'Te revisa Almudena', p: 'Todas las revisiones y pruebas las hace ella personalmente.' },
          { t: 'Con cita, a tu hora', p: 'Pides tu cita online o por teléfono, el día y la hora que mejor te vengan.' },
          { t: 'Tu historial, al día', p: 'Guardamos tus graduaciones para seguir cómo evoluciona tu vista.' },
        ],
      },
    },
    contacto: {
      eb: 'Contacto',
      h1: ['Hablemos.', 'Estamos en Barbate.'],
      lead: 'Llámanos, escríbenos o pide tu cita online. Te atendemos encantados.',
      llama: 'Llámanos', escribe: 'Escríbenos', visita: 'Visítanos', cita: { t: 'Pide tu cita online', p: 'Elige el día y la hora que mejor te vengan.' },
    },
    cta: { t: ['¿Una cita para', 'verte mejor?'] },
  },
  en: {
    meta: {
      inicio: 'Óptica Andalus, your family optician in Barbate (Cádiz). Eye tests, contact lenses, tonometry, slit-lamp examination and retinography. Book online.',
      nosotros: 'Óptica Andalus is the Mesa family’s optician in Barbate. Meet the team.',
      contacto: 'Phone, email, address and online booking for Óptica Andalus, C/ Pío XII, 13, Barbate (Cádiz).',
    },
    inicio: {
      eb: 'Optician & optometry · Barbate',
      h1: ['See the', 'difference.'],
      p: 'Your friendly family optician. We check your eyes, fit your contact lenses and help you choose your glasses.',
      verServicios: 'Our services',
      widgetCita: { t: 'Book online', p: 'Choose the day and time that suit you best.' },
      widgetTel: 'Call us',
      bajar: 'Discover',
      cinta: ['See the difference', 'Your family optician', 'Barbate', 'See you soon!'],
      intro: { eb: 'Óptica Andalus', h2: ['We look after your eyes', 'like our family’s.'], lead: 'The practice is led by Almudena Mesa, a qualified optician and optometrist. She carries out every eye test herself.', cta: 'Meet us' },
      servicios: { eb: 'Our services', h2: ['Everything your eyes', 'need, right here.'], lead: 'Check-ups, tests and fittings to get to know your eyes and look after them from one visit to the next.' },
      cita: {
        eb: 'Online booking',
        h2: ['Your next appointment.', 'In sight.'],
        pasos: [
          { t: 'Go online', p: 'Visit citas.opticaandalus.com or scan the QR code in the shop.' },
          { t: 'Choose', p: 'The day and time that suit you best.' },
          { t: 'Come in', p: 'We are at C/ Pío XII, 13. See you soon!' },
        ],
      },
      detalle: { eb: 'Óptica Andalus', h2: ['Down to the', 'last detail.'], lead: 'Our identity goes with you, from the counter to your glasses case.' },
      visita: { eb: 'Come and see us', h2: ['We look forward', 'to seeing you.'], lead: 'At C/ Pío XII, 13, in Barbate.' },
    },
    nosotros: {
      eb: 'About us',
      h1: ['A family optician,', 'in Barbate.'],
      lead: 'Óptica Andalus is the Mesa family’s optician. Rafael Mesa is the owner and his daughter, Almudena Mesa Mateo, a qualified optician and optometrist, is the technical director.',
      equipo: { eb: 'Team', h2: ['The people', 'who look after you.'] },
      asi: {
        eb: 'How we work',
        h2: ['Close to you,', 'never rushed.'],
        items: [
          { t: 'Almudena sees you', p: 'She carries out every check-up and test personally.' },
          { t: 'By appointment, on your time', p: 'Book online or by phone, on the day and at the time that suit you best.' },
          { t: 'Your history, up to date', p: 'We keep your prescriptions to follow how your eyesight changes.' },
        ],
      },
    },
    contacto: {
      eb: 'Contact',
      h1: ['Let’s talk.', 'We are in Barbate.'],
      lead: 'Call us, write to us or book your appointment online. We will be happy to help.',
      llama: 'Call us', escribe: 'Write to us', visita: 'Visit us', cita: { t: 'Book online', p: 'Choose the day and time that suit you best.' },
    },
    cta: { t: ['Time to see', 'better?'] },
  },
  fr: {
    meta: {
      inicio: 'Óptica Andalus, votre opticien familial à Barbate (Cadix). Examen de la vue, lentilles de contact, tonométrie, biomicroscopie et rétinographie. Rendez-vous en ligne.',
      nosotros: 'Óptica Andalus est l’opticien de la famille Mesa à Barbate. Découvrez l’équipe.',
      contacto: 'Téléphone, e-mail, adresse et rendez-vous en ligne d’Óptica Andalus, C/ Pío XII, 13, Barbate (Cadix).',
    },
    inicio: {
      eb: 'Optique et optométrie · Barbate',
      h1: ['Vous allez', 'bien voir.'],
      p: 'Votre opticien familial, tout proche. Nous contrôlons votre vue, adaptons vos lentilles et vous aidons à choisir vos lunettes.',
      verServicios: 'Nos services',
      widgetCita: { t: 'Rendez-vous en ligne', p: 'Choisissez le jour et l’heure qui vous conviennent.' },
      widgetTel: 'Appelez-nous',
      bajar: 'Découvrir',
      cinta: ['Vous allez bien voir', 'Votre opticien familial', 'Barbate', 'À très bientôt !'],
      intro: { eb: 'Óptica Andalus', h2: ['Nous prenons soin de vos yeux', 'comme de ceux de notre famille.'], lead: 'Le magasin est dirigé par Almudena Mesa, diplômée en optique et optométrie. C’est elle qui réalise tous les examens.', cta: 'Qui sommes-nous' },
      servicios: { eb: 'Nos services', h2: ['Tout ce dont vos yeux', 'ont besoin, ici.'], lead: 'Contrôles, examens et adaptations pour connaître vos yeux et en prendre soin d’une visite à l’autre.' },
      cita: {
        eb: 'Rendez-vous en ligne',
        h2: ['Votre prochain rendez-vous.', 'En vue.'],
        pasos: [
          { t: 'Connectez-vous', p: 'Sur citas.opticaandalus.com ou scannez le QR code du magasin.' },
          { t: 'Choisissez', p: 'Le jour et l’heure qui vous conviennent.' },
          { t: 'Venez', p: 'Nous sommes au C/ Pío XII, 13. À très bientôt !' },
        ],
      },
      detalle: { eb: 'Óptica Andalus', h2: ['Jusque dans', 'le moindre détail.'], lead: 'Notre image vous accompagne, du comptoir jusqu’à l’étui de vos lunettes.' },
      visita: { eb: 'Venez nous voir', h2: ['Nous vous attendons', 'à Barbate.'], lead: 'Au C/ Pío XII, 13, à Barbate.' },
    },
    nosotros: {
      eb: 'Qui sommes-nous',
      h1: ['Un opticien de famille,', 'à Barbate.'],
      lead: 'Óptica Andalus est l’opticien de la famille Mesa. Rafael Mesa en est le titulaire et sa fille, Almudena Mesa Mateo, diplômée en optique et optométrie, en est la directrice technique.',
      equipo: { eb: 'Équipe', h2: ['Les personnes', 'qui vous accueillent.'] },
      asi: {
        eb: 'Notre façon de travailler',
        h2: ['Proches de vous,', 'sans précipitation.'],
        items: [
          { t: 'Almudena vous reçoit', p: 'Elle réalise elle-même tous les contrôles et examens.' },
          { t: 'Sur rendez-vous, à votre heure', p: 'En ligne ou par téléphone, le jour et à l’heure qui vous conviennent.' },
          { t: 'Votre historique, à jour', p: 'Nous conservons vos corrections pour suivre l’évolution de votre vue.' },
        ],
      },
    },
    contacto: {
      eb: 'Contact',
      h1: ['Parlons-en.', 'Nous sommes à Barbate.'],
      lead: 'Appelez-nous, écrivez-nous ou prenez rendez-vous en ligne. C’est avec plaisir.',
      llama: 'Appelez-nous', escribe: 'Écrivez-nous', visita: 'Venez nous voir', cita: { t: 'Rendez-vous en ligne', p: 'Choisissez le jour et l’heure qui vous conviennent.' },
    },
    cta: { t: ['Envie de', 'mieux voir ?'] },
  },
  de: {
    meta: {
      inicio: 'Óptica Andalus, Ihr Familienoptiker in Barbate (Cádiz). Sehtest, Kontaktlinsen, Tonometrie, Spaltlampenuntersuchung und Netzhautfotografie. Termin online buchen.',
      nosotros: 'Óptica Andalus ist der Optiker der Familie Mesa in Barbate. Lernen Sie das Team kennen.',
      contacto: 'Telefon, E-Mail, Adresse und Online-Termin von Óptica Andalus, C/ Pío XII, 13, Barbate (Cádiz).',
    },
    inicio: {
      eb: 'Augenoptik und Optometrie · Barbate',
      h1: ['Sie werden', 'staunen.'],
      p: 'Ihr Familienoptiker, ganz in der Nähe. Wir prüfen Ihre Augen, passen Ihre Kontaktlinsen an und helfen Ihnen bei der Wahl Ihrer Brille.',
      verServicios: 'Unsere Leistungen',
      widgetCita: { t: 'Online-Termin', p: 'Wählen Sie den Tag und die Uhrzeit, die Ihnen passen.' },
      widgetTel: 'Rufen Sie uns an',
      bajar: 'Entdecken',
      cinta: ['Sie werden staunen', 'Ihr Familienoptiker', 'Barbate', 'Bis bald!'],
      intro: { eb: 'Óptica Andalus', h2: ['Wir kümmern uns um Ihre Augen', 'wie um die unserer Familie.'], lead: 'Geleitet wird das Geschäft von Almudena Mesa, diplomierte Augenoptikerin und Optometristin. Alle Untersuchungen macht sie selbst.', cta: 'Über uns' },
      servicios: { eb: 'Unsere Leistungen', h2: ['Alles, was Ihre Augen', 'brauchen, hier.'], lead: 'Kontrollen, Untersuchungen und Anpassungen, um Ihre Augen kennenzulernen und von Termin zu Termin zu begleiten.' },
      cita: {
        eb: 'Online-Termin',
        h2: ['Ihr nächster Termin.', 'In Sicht.'],
        pasos: [
          { t: 'Online gehen', p: 'Auf citas.opticaandalus.com oder den QR-Code im Geschäft scannen.' },
          { t: 'Wählen', p: 'Den Tag und die Uhrzeit, die Ihnen passen.' },
          { t: 'Vorbeikommen', p: 'Wir sind in der C/ Pío XII, 13. Bis bald!' },
        ],
      },
      detalle: { eb: 'Óptica Andalus', h2: ['Bis ins', 'letzte Detail.'], lead: 'Unser Erscheinungsbild begleitet Sie, von der Theke bis zum Brillenetui.' },
      visita: { eb: 'Besuchen Sie uns', h2: ['Wir freuen uns', 'auf Ihren Besuch.'], lead: 'In der C/ Pío XII, 13, in Barbate.' },
    },
    nosotros: {
      eb: 'Über uns',
      h1: ['Ein Familienoptiker,', 'in Barbate.'],
      lead: 'Óptica Andalus ist der Optiker der Familie Mesa. Inhaber ist Rafael Mesa; seine Tochter Almudena Mesa Mateo, diplomierte Augenoptikerin und Optometristin, ist die technische Leiterin.',
      equipo: { eb: 'Team', h2: ['Die Menschen,', 'die für Sie da sind.'] },
      asi: {
        eb: 'So arbeiten wir',
        h2: ['Nah bei Ihnen,', 'ohne Eile.'],
        items: [
          { t: 'Almudena untersucht Sie', p: 'Alle Kontrollen und Untersuchungen macht sie persönlich.' },
          { t: 'Mit Termin, zu Ihrer Zeit', p: 'Online oder telefonisch, am Tag und zur Uhrzeit, die Ihnen passen.' },
          { t: 'Ihre Werte, immer aktuell', p: 'Wir speichern Ihre Sehwerte, um die Entwicklung Ihrer Augen zu verfolgen.' },
        ],
      },
    },
    contacto: {
      eb: 'Kontakt',
      h1: ['Sprechen wir.', 'Wir sind in Barbate.'],
      lead: 'Rufen Sie uns an, schreiben Sie uns oder buchen Sie Ihren Termin online. Wir freuen uns auf Sie.',
      llama: 'Anrufen', escribe: 'Schreiben', visita: 'Besuchen', cita: { t: 'Online-Termin', p: 'Wählen Sie den Tag und die Uhrzeit, die Ihnen passen.' },
    },
    cta: { t: ['Zeit, besser', 'zu sehen?'] },
  },
} satisfies Record<Idioma, unknown>;
