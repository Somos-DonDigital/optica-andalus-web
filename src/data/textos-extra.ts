/**
 * Textos de la portada nueva, productos y posicionamiento local (Barbate).
 * SEO: el <h1> de la portada es «Óptica en Barbate» y cada título lleva la localidad.
 */
import type { Idioma } from './i18n';

export interface Pregunta { q: string; a: string }

export const EXTRA = {
  es: {
    tituloInicio: 'Óptica en Barbate · Óptica Andalus | Revisión de la vista, gafas y lentillas',
    h1: 'Óptica en Barbate',
    lema: ['Verás', 'qué bien.'],
    razones: {
      eb: 'Por qué Óptica Andalus',
      h2: ['Una óptica de aquí,', 'con todo lo que necesitas.'],
      items: [
        { t: 'Te revisa una optometrista', p: 'Almudena Mesa, diplomada en Óptica y Optometría (col. 13.004), hace todas las revisiones.' },
        { t: 'Cita online, a tu hora', p: 'Eliges el día y la hora desde el móvil, sin esperas ni llamadas.' },
        { t: 'Tu historial, guardado', p: 'Guardamos tus graduaciones para ver cómo evoluciona tu vista.' },
        { t: 'Una óptica de familia', p: 'La óptica de la familia Mesa, en el corazón de Barbate.' },
      ],
    },
    productos: {
      eb: 'Productos',
      h2: ['Gafas, lentillas', 'y todo lo demás.'],
      lead: 'Ven a probártelas. Te ayudamos a elegir la montura, los cristales o las lentillas que mejor te van.',
      ver: 'Ver productos',
      h1: ['Encuentra las tuyas.', 'Te ayudamos a elegir.'],
      leadPagina: 'Gafas graduadas, gafas de sol, lentes de contacto y accesorios en Óptica Andalus, en Barbate. Ven a probártelas y te aconsejamos.',
      pregunta: '¿Buscas un modelo o una marca en concreto? Pregúntanos.',
    },
    barbate: {
      eb: 'Tu óptica en Barbate',
      h2: ['En Barbate,', 'a un paso de ti.'],
      p: 'Estamos en la calle Pío XII, 13, en Barbate (Cádiz). Si vives en Barbate, Zahara de los Atunes, Vejer de la Frontera o Los Caños de Meca, te queda muy cerca: pide tu cita online y elige la hora que mejor te venga.',
    },
    faq: [
      { q: '¿Dónde está Óptica Andalus?', a: 'En la calle Pío XII, 13, 11160 Barbate (Cádiz).' },
      { q: '¿Cómo pido cita en la óptica?', a: 'Online, en citas.opticaandalus.com, eligiendo el día y la hora, o llamando al 956 43 29 01 o al 665 63 76 88.' },
      { q: '¿Qué días hay citas?', a: 'De lunes a jueves, por la mañana y por la tarde, y los viernes por la mañana.' },
      { q: '¿Quién me hace la revisión de la vista?', a: 'Almudena Mesa Mateo, diplomada en Óptica y Optometría (colegiada n.º 13.004). Todas las revisiones las hace ella.' },
      { q: '¿Hacéis la revisión de la vista para el carnet de conducir?', a: 'Sí. Pide cita eligiendo el servicio del carnet de conducir.' },
      { q: '¿Adaptáis lentes de contacto?', a: 'Sí. Medimos tu ojo, probamos lentillas contigo y te enseñamos a ponértelas, quitártelas y cuidarlas.' },
    ] as Pregunta[],
    metaProductos: 'Gafas graduadas, gafas de sol, lentes de contacto y accesorios en Barbate. Ven a Óptica Andalus, C/ Pío XII, 13.',
  },
  en: {
    tituloInicio: 'Optician in Barbate · Óptica Andalus | Eye tests, glasses and contact lenses',
    h1: 'Optician in Barbate',
    lema: ['See the', 'difference.'],
    razones: {
      eb: 'Why Óptica Andalus',
      h2: ['A local optician,', 'with everything you need.'],
      items: [
        { t: 'An optometrist sees you', p: 'Almudena Mesa, a qualified optician and optometrist (reg. 13.004), carries out every eye test.' },
        { t: 'Book online, on your time', p: 'Pick the day and time from your phone, no waiting or calls.' },
        { t: 'Your history, kept', p: 'We keep your prescriptions to follow how your eyesight changes.' },
        { t: 'A family business', p: 'The Mesa family’s optician, in the heart of Barbate.' },
      ],
    },
    productos: {
      eb: 'Products',
      h2: ['Glasses, contact lenses', 'and everything else.'],
      lead: 'Come and try them on. We help you choose the frames, lenses or contact lenses that suit you best.',
      ver: 'See products',
      h1: ['Find yours.', 'We’ll help you choose.'],
      leadPagina: 'Prescription glasses, sunglasses, contact lenses and accessories at Óptica Andalus in Barbate. Come and try them on.',
      pregunta: 'Looking for a particular model or brand? Just ask.',
    },
    barbate: {
      eb: 'Your optician in Barbate',
      h2: ['In Barbate,', 'close to you.'],
      p: 'We are at C/ Pío XII, 13, in Barbate (Cádiz). If you live in Barbate, Zahara de los Atunes, Vejer de la Frontera or Los Caños de Meca, we are close by: book online and choose the time that suits you best.',
    },
    faq: [
      { q: 'Where is Óptica Andalus?', a: 'At C/ Pío XII, 13, 11160 Barbate (Cádiz), Spain.' },
      { q: 'How do I book an appointment?', a: 'Online at citas.opticaandalus.com, choosing the day and time, or by calling +34 956 43 29 01 or +34 665 63 76 88.' },
      { q: 'When are appointments available?', a: 'Monday to Thursday, morning and afternoon, and Friday mornings.' },
      { q: 'Who carries out the eye test?', a: 'Almudena Mesa Mateo, a qualified optician and optometrist (registration no. 13.004). She does every eye test herself.' },
      { q: 'Do you do eye tests for the driving licence?', a: 'Yes. Book an appointment and choose the driving licence service.' },
      { q: 'Do you fit contact lenses?', a: 'Yes. We measure your eye, try lenses with you and show you how to put them in, take them out and care for them.' },
    ] as Pregunta[],
    metaProductos: 'Prescription glasses, sunglasses, contact lenses and accessories in Barbate. Visit Óptica Andalus, C/ Pío XII, 13.',
  },
  fr: {
    tituloInicio: 'Opticien à Barbate · Óptica Andalus | Examen de la vue, lunettes et lentilles',
    h1: 'Opticien à Barbate',
    lema: ['Vous allez', 'bien voir.'],
    razones: {
      eb: 'Pourquoi Óptica Andalus',
      h2: ['Un opticien d’ici,', 'avec tout ce qu’il vous faut.'],
      items: [
        { t: 'Une optométriste vous reçoit', p: 'Almudena Mesa, diplômée en optique et optométrie (n° 13.004), réalise tous les examens.' },
        { t: 'Rendez-vous en ligne', p: 'Choisissez le jour et l’heure depuis votre mobile, sans attente ni appel.' },
        { t: 'Votre historique, conservé', p: 'Nous gardons vos corrections pour suivre l’évolution de votre vue.' },
        { t: 'Une affaire de famille', p: 'L’opticien de la famille Mesa, au cœur de Barbate.' },
      ],
    },
    productos: {
      eb: 'Produits',
      h2: ['Lunettes, lentilles', 'et tout le reste.'],
      lead: 'Venez les essayer. Nous vous aidons à choisir la monture, les verres ou les lentilles qui vous vont le mieux.',
      ver: 'Voir les produits',
      h1: ['Trouvez les vôtres.', 'Nous vous conseillons.'],
      leadPagina: 'Lunettes de vue, lunettes de soleil, lentilles de contact et accessoires chez Óptica Andalus, à Barbate. Venez les essayer.',
      pregunta: 'Vous cherchez un modèle ou une marque en particulier ? Demandez-nous.',
    },
    barbate: {
      eb: 'Votre opticien à Barbate',
      h2: ['À Barbate,', 'tout près de vous.'],
      p: 'Nous sommes au C/ Pío XII, 13, à Barbate (Cadix). Si vous êtes à Barbate, Zahara de los Atunes, Vejer de la Frontera ou Los Caños de Meca, nous sommes tout près : prenez rendez-vous en ligne à l’heure qui vous convient.',
    },
    faq: [
      { q: 'Où se trouve Óptica Andalus ?', a: 'Au C/ Pío XII, 13, 11160 Barbate (Cadix), Espagne.' },
      { q: 'Comment prendre rendez-vous ?', a: 'En ligne sur citas.opticaandalus.com, en choisissant le jour et l’heure, ou par téléphone au +34 956 43 29 01 ou +34 665 63 76 88.' },
      { q: 'Quels jours y a-t-il des rendez-vous ?', a: 'Du lundi au jeudi, matin et après-midi, et le vendredi matin.' },
      { q: 'Qui réalise l’examen de la vue ?', a: 'Almudena Mesa Mateo, diplômée en optique et optométrie (n° 13.004). Elle réalise elle-même tous les examens.' },
      { q: 'Faites-vous l’examen de la vue pour le permis de conduire ?', a: 'Oui. Prenez rendez-vous en choisissant le service permis de conduire.' },
      { q: 'Adaptez-vous les lentilles de contact ?', a: 'Oui. Nous mesurons votre œil, essayons des lentilles avec vous et vous apprenons à les poser, les retirer et les entretenir.' },
    ] as Pregunta[],
    metaProductos: 'Lunettes de vue, lunettes de soleil, lentilles de contact et accessoires à Barbate. Óptica Andalus, C/ Pío XII, 13.',
  },
  de: {
    tituloInicio: 'Optiker in Barbate · Óptica Andalus | Sehtest, Brillen und Kontaktlinsen',
    h1: 'Optiker in Barbate',
    lema: ['Sie werden', 'staunen.'],
    razones: {
      eb: 'Warum Óptica Andalus',
      h2: ['Ein Optiker von hier,', 'mit allem, was Sie brauchen.'],
      items: [
        { t: 'Eine Optometristin untersucht Sie', p: 'Almudena Mesa, diplomierte Augenoptikerin und Optometristin (Nr. 13.004), macht alle Untersuchungen.' },
        { t: 'Online-Termin, zu Ihrer Zeit', p: 'Tag und Uhrzeit bequem am Handy wählen, ohne Warten und Anrufen.' },
        { t: 'Ihre Werte, gespeichert', p: 'Wir speichern Ihre Sehwerte, um die Entwicklung zu verfolgen.' },
        { t: 'Ein Familienbetrieb', p: 'Der Optiker der Familie Mesa, mitten in Barbate.' },
      ],
    },
    productos: {
      eb: 'Produkte',
      h2: ['Brillen, Kontaktlinsen', 'und alles andere.'],
      lead: 'Kommen Sie zum Anprobieren. Wir helfen Ihnen bei der Wahl der Fassung, der Gläser oder der Kontaktlinsen.',
      ver: 'Produkte ansehen',
      h1: ['Finden Sie Ihre.', 'Wir beraten Sie.'],
      leadPagina: 'Korrektionsbrillen, Sonnenbrillen, Kontaktlinsen und Zubehör bei Óptica Andalus in Barbate. Kommen Sie zum Anprobieren.',
      pregunta: 'Sie suchen ein bestimmtes Modell oder eine Marke? Fragen Sie uns.',
    },
    barbate: {
      eb: 'Ihr Optiker in Barbate',
      h2: ['In Barbate,', 'ganz in Ihrer Nähe.'],
      p: 'Sie finden uns in der C/ Pío XII, 13, in Barbate (Cádiz). Ob Barbate, Zahara de los Atunes, Vejer de la Frontera oder Los Caños de Meca: Wir sind ganz in der Nähe. Buchen Sie Ihren Termin online zur passenden Uhrzeit.',
    },
    faq: [
      { q: 'Wo befindet sich Óptica Andalus?', a: 'In der C/ Pío XII, 13, 11160 Barbate (Cádiz), Spanien.' },
      { q: 'Wie vereinbare ich einen Termin?', a: 'Online auf citas.opticaandalus.com mit Tag und Uhrzeit Ihrer Wahl oder telefonisch unter +34 956 43 29 01 bzw. +34 665 63 76 88.' },
      { q: 'An welchen Tagen gibt es Termine?', a: 'Montag bis Donnerstag vormittags und nachmittags, freitags vormittags.' },
      { q: 'Wer macht den Sehtest?', a: 'Almudena Mesa Mateo, diplomierte Augenoptikerin und Optometristin (Nr. 13.004). Sie macht alle Untersuchungen selbst.' },
      { q: 'Machen Sie Sehtests für den Führerschein?', a: 'Ja. Vereinbaren Sie einen Termin und wählen Sie die Leistung Führerschein.' },
      { q: 'Passen Sie Kontaktlinsen an?', a: 'Ja. Wir vermessen Ihr Auge, probieren Linsen mit Ihnen aus und zeigen Ihnen Einsetzen, Herausnehmen und Pflege.' },
    ] as Pregunta[],
    metaProductos: 'Korrektionsbrillen, Sonnenbrillen, Kontaktlinsen und Zubehör in Barbate. Óptica Andalus, C/ Pío XII, 13.',
  },
} satisfies Record<Idioma, unknown>;

/** Categorías de productos (sin marcas hasta que la óptica nos pase las suyas). */
export const PRODUCTOS: { id: string; dibujo: 'gafas' | 'sol' | 'lentilla' | 'estuche'; color: string; textos: Record<Idioma, { t: string; p: string }> }[] = [
  { id: 'gafas-graduadas', dibujo: 'gafas', color: 'cristalino', textos: {
    es: { t: 'Gafas graduadas', p: 'Monturas para cada estilo y cada cara, con cristales hechos a tu graduación.' },
    en: { t: 'Prescription glasses', p: 'Frames for every style and face, with lenses made to your prescription.' },
    fr: { t: 'Lunettes de vue', p: 'Des montures pour chaque style et chaque visage, avec des verres faits à votre correction.' },
    de: { t: 'Korrektionsbrillen', p: 'Fassungen für jeden Stil und jedes Gesicht, mit Gläsern nach Ihrer Sehstärke.' } } },
  { id: 'gafas-sol', dibujo: 'sol', color: 'arena', textos: {
    es: { t: 'Gafas de sol', p: 'Protege tus ojos del sol de Barbate. También con tu graduación.' },
    en: { t: 'Sunglasses', p: 'Protect your eyes from the Barbate sun. Also with your prescription.' },
    fr: { t: 'Lunettes de soleil', p: 'Protégez vos yeux du soleil de Barbate. Aussi à votre vue.' },
    de: { t: 'Sonnenbrillen', p: 'Schützen Sie Ihre Augen vor der Sonne Barbates. Auch mit Ihrer Sehstärke.' } } },
  { id: 'lentillas', dibujo: 'lentilla', color: 'aguamarina', textos: {
    es: { t: 'Lentes de contacto', p: 'Lentillas y líquidos de mantenimiento, con la adaptación hecha por Almudena.' },
    en: { t: 'Contact lenses', p: 'Contact lenses and care solutions, fitted by Almudena.' },
    fr: { t: 'Lentilles de contact', p: 'Lentilles et produits d’entretien, avec l’adaptation réalisée par Almudena.' },
    de: { t: 'Kontaktlinsen', p: 'Kontaktlinsen und Pflegemittel, angepasst von Almudena.' } } },
  { id: 'accesorios', dibujo: 'estuche', color: 'oceano', textos: {
    es: { t: 'Accesorios', p: 'Estuches, fundas y gamuzas para llevar tus gafas siempre bien cuidadas.' },
    en: { t: 'Accessories', p: 'Cases, pouches and cleaning cloths to keep your glasses in perfect shape.' },
    fr: { t: 'Accessoires', p: 'Étuis, pochettes et chiffonnettes pour garder vos lunettes en parfait état.' },
    de: { t: 'Zubehör', p: 'Etuis, Beutel und Putztücher, damit Ihre Brille immer gepflegt bleibt.' } } },
];
