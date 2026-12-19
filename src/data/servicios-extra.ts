/**
 * Información de valor de cada servicio: lo que conviene saber antes de venir,
 * para quién es, preguntas frecuentes y el bloque de confianza con Almudena.
 * Textos divulgativos y generales, sin diagnósticos ni promesas: pendientes de validar por Almudena.
 * Criterio: cuando una prueba detecta algo que debe valorar un oftalmólogo, se deriva con informe.
 */
import type { Idioma } from './i18n';

type Fila = [string, string];
export interface ExtraServicio { ficha: Fila[]; senales: string[]; faq: { q: string; a: string }[] }

/** Rótulos y bloque de confianza, comunes a los seis servicios */
export const SV_UI: Record<Idioma, {
  fichaT: string; fichaEb: string; senalesEb: string; faqEb: string; faqT: string; otros: string;
  confianza: { eb: string; t: string; p: string; puntos: string[]; firma: string; cargo: string };
}> = {
  es: {
    fichaEb: 'Antes de venir', fichaT: 'Lo que conviene saber.', senalesEb: '¿Es para ti?', faqEb: 'Preguntas frecuentes', faqT: 'Tus dudas, resueltas.', otros: 'Otros servicios',
    confianza: {
      eb: 'Con Almudena', t: 'En manos de una óptica-optometrista colegiada.',
      p: 'Te atiende Almudena Mesa Mateo, diplomada en Óptica y Optometría y colegiada n.º 13.004. Óptica Andalus es un establecimiento sanitario autorizado desde 2007.',
      puntos: ['Cada cita tiene su tiempo reservado. Sin prisas.', 'Te explicamos cada resultado con palabras claras.', 'Guardamos tus pruebas para compararlas en cada revisión.', 'Si vemos algo que debe valorar un oftalmólogo, te lo decimos y te damos un informe.'],
      firma: 'Almudena Mesa Mateo', cargo: 'Óptica-optometrista · Col. n.º 13.004',
    },
  },
  en: {
    fichaEb: 'Before you come', fichaT: 'Good to know.', senalesEb: 'Is it for you?', faqEb: 'Frequently asked questions', faqT: 'Your questions, answered.', otros: 'Other services',
    confianza: {
      eb: 'With Almudena', t: 'In the hands of a registered optometrist.',
      p: 'You will be seen by Almudena Mesa Mateo, graduate in Optics and Optometry, registration no. 13.004. Óptica Andalus has been an authorised healthcare establishment since 2007.',
      puntos: ['Every appointment has its own reserved time. No rush.', 'We explain every result in plain words.', 'We keep your tests to compare them at each check-up.', 'If we see something an ophthalmologist should assess, we tell you and give you a report.'],
      firma: 'Almudena Mesa Mateo', cargo: 'Optometrist · Reg. no. 13.004',
    },
  },
  fr: {
    fichaEb: 'Avant de venir', fichaT: 'Ce qu’il faut savoir.', senalesEb: 'Est-ce pour vous ?', faqEb: 'Questions fréquentes', faqT: 'Vos questions, nos réponses.', otros: 'Autres services',
    confianza: {
      eb: 'Avec Almudena', t: 'Entre les mains d’une opticienne-optométriste diplômée.',
      p: 'Vous êtes reçu par Almudena Mesa Mateo, diplômée en optique et optométrie, inscrite à l’ordre sous le n° 13.004. Óptica Andalus est un établissement de santé agréé depuis 2007.',
      puntos: ['Chaque rendez-vous a son temps réservé. Sans précipitation.', 'Nous vous expliquons chaque résultat avec des mots simples.', 'Nous gardons vos examens pour les comparer à chaque contrôle.', 'Si nous voyons quelque chose qu’un ophtalmologiste doit évaluer, nous vous le disons et vous remettons un compte rendu.'],
      firma: 'Almudena Mesa Mateo', cargo: 'Opticienne-optométriste · N° 13.004',
    },
  },
  de: {
    fichaEb: 'Vor Ihrem Besuch', fichaT: 'Gut zu wissen.', senalesEb: 'Ist das für Sie?', faqEb: 'Häufige Fragen', faqT: 'Ihre Fragen, beantwortet.', otros: 'Weitere Leistungen',
    confianza: {
      eb: 'Bei Almudena', t: 'In den Händen einer zugelassenen Optometristin.',
      p: 'Sie werden von Almudena Mesa Mateo betreut, Diplom in Optik und Optometrie, Kammernummer 13.004. Óptica Andalus ist seit 2007 eine zugelassene Gesundheitseinrichtung.',
      puntos: ['Jeder Termin hat seine reservierte Zeit. Ohne Eile.', 'Wir erklären jedes Ergebnis verständlich.', 'Wir speichern Ihre Untersuchungen, um sie bei jeder Kontrolle zu vergleichen.', 'Sehen wir etwas, das ein Augenarzt beurteilen sollte, sagen wir es Ihnen und geben Ihnen einen Bericht mit.'],
      firma: 'Almudena Mesa Mateo', cargo: 'Optometristin · Nr. 13.004',
    },
  },
};

export const SV_EXTRA: Record<string, Record<Idioma, ExtraServicio>> = {
  'examen-visual': {
    es: {
      ficha: [['Duración', 'Unos 30 minutos.'], ['¿Duele?', 'No. Nada toca el ojo.'], ['Qué traer', 'Tus gafas o lentillas actuales y, si la tienes, tu última graduación.'], ['Qué te llevas', 'Tu graduación explicada y, si la pides, por escrito.']],
      senales: ['Ves borroso de lejos o te cuesta leer de cerca.', 'Te duele la cabeza o se te cansa la vista con las pantallas.', 'Alejas el móvil para leer o guiñas los ojos para ver.', 'Hace más de un año de tu última revisión.'],
      faq: [
        { q: '¿Cada cuánto conviene revisarse la vista?', a: 'Como norma general, una vez al año. Antes, si notas cambios en tu visión. En niños y a partir de los 40 años es especialmente importante no saltarse las revisiones.' },
        { q: '¿El examen visual es lo mismo que ir al oftalmólogo?', a: 'No. En el examen visual medimos cómo ves y tu graduación. Si vemos algo que no corresponde a una graduación, te lo explicamos y te derivamos al oftalmólogo con un informe.' },
        { q: '¿Pueden revisar a niños?', a: 'Sí. Adaptamos las pruebas a su edad. Conviene revisar la vista antes de empezar el colegio y cada año después.' },
      ],
    },
    en: {
      ficha: [['Duration', 'About 30 minutes.'], ['Does it hurt?', 'No. Nothing touches your eye.'], ['What to bring', 'Your current glasses or contact lenses and, if you have it, your last prescription.'], ['What you take away', 'Your prescription explained and, if you ask, in writing.']],
      senales: ['Distant things look blurry or reading up close is hard.', 'You get headaches or tired eyes with screens.', 'You hold your phone further away or squint to see.', 'Your last check-up was more than a year ago.'],
      faq: [
        { q: 'How often should I have my eyes checked?', a: 'As a general rule, once a year. Sooner if you notice changes. It is especially important for children and from the age of 40.' },
        { q: 'Is an eye test the same as seeing an ophthalmologist?', a: 'No. In an eye test we measure how you see and your prescription. If we see something that is not a matter of prescription, we explain it and refer you to an ophthalmologist with a report.' },
        { q: 'Do you test children?', a: 'Yes. We adapt the tests to their age. It is a good idea to check their eyes before they start school and every year after.' },
      ],
    },
    fr: {
      ficha: [['Durée', 'Environ 30 minutes.'], ['Est-ce douloureux ?', 'Non. Rien ne touche l’œil.'], ['À apporter', 'Vos lunettes ou lentilles actuelles et, si vous l’avez, votre dernière ordonnance.'], ['Ce que vous emportez', 'Votre correction expliquée et, si vous le souhaitez, par écrit.']],
      senales: ['Vous voyez flou de loin ou lire de près devient difficile.', 'Vous avez mal à la tête ou les yeux fatigués devant les écrans.', 'Vous éloignez le téléphone pour lire ou plissez les yeux.', 'Votre dernier contrôle date de plus d’un an.'],
      faq: [
        { q: 'À quelle fréquence contrôler sa vue ?', a: 'En règle générale, une fois par an. Plus tôt si vous remarquez des changements. C’est particulièrement important chez l’enfant et à partir de 40 ans.' },
        { q: 'L’examen de la vue remplace-t-il l’ophtalmologiste ?', a: 'Non. Nous mesurons votre vision et votre correction. Si nous voyons quelque chose qui ne relève pas d’une correction, nous vous l’expliquons et vous orientons vers un ophtalmologiste avec un compte rendu.' },
        { q: 'Examinez-vous les enfants ?', a: 'Oui. Nous adaptons les tests à leur âge. Il est conseillé de contrôler leur vue avant l’entrée à l’école, puis chaque année.' },
      ],
    },
    de: {
      ficha: [['Dauer', 'Etwa 30 Minuten.'], ['Tut es weh?', 'Nein. Nichts berührt das Auge.'], ['Mitbringen', 'Ihre aktuelle Brille oder Kontaktlinsen und, falls vorhanden, Ihre letzten Werte.'], ['Was Sie mitnehmen', 'Ihre Sehstärke verständlich erklärt und auf Wunsch schriftlich.']],
      senales: ['Sie sehen in der Ferne unscharf oder das Lesen fällt schwer.', 'Sie haben Kopfschmerzen oder müde Augen am Bildschirm.', 'Sie halten das Handy weiter weg oder kneifen die Augen zusammen.', 'Ihr letzter Sehtest ist über ein Jahr her.'],
      faq: [
        { q: 'Wie oft sollte man die Augen prüfen lassen?', a: 'In der Regel einmal im Jahr. Früher, wenn Sie Veränderungen bemerken. Bei Kindern und ab 40 ist es besonders wichtig.' },
        { q: 'Ersetzt der Sehtest den Augenarzt?', a: 'Nein. Wir messen, wie Sie sehen, und Ihre Sehstärke. Sehen wir etwas, das keine Frage der Sehstärke ist, erklären wir es Ihnen und überweisen Sie mit einem Bericht an einen Augenarzt.' },
        { q: 'Untersuchen Sie auch Kinder?', a: 'Ja. Wir passen die Tests an ihr Alter an. Sinnvoll ist ein Sehtest vor der Einschulung und danach jedes Jahr.' },
      ],
    },
  },
  'lentes-contacto': {
    es: {
      ficha: [['Duración', 'La primera cita es algo más larga. Después hay revisiones de seguimiento.'], ['¿Duele?', 'No. Al principio notarás la lentilla unos minutos; es normal.'], ['Qué traer', 'Tus gafas y, si ya usas lentillas, las que llevas y su estuche.'], ['Qué te llevas', 'Lentillas a tu medida, y te enseñamos a ponerlas, quitarlas y cuidarlas.']],
      senales: ['Quieres dejar las gafas para el deporte o el día a día.', 'Llevas lentillas y notas el ojo seco, rojo o cansado.', 'Ves peor con las lentillas que con las gafas.', 'Hace tiempo que nadie revisa cómo te sientan.'],
      faq: [
        { q: '¿Puedo usar lentillas si tengo astigmatismo o vista cansada?', a: 'En muchos casos, sí. Hay lentillas tóricas para el astigmatismo y multifocales para la vista cansada. En la adaptación vemos cuál te va bien.' },
        { q: '¿Puedo dormir con las lentillas?', a: 'Por regla general, no. Dormir con ellas aumenta el riesgo de infección. Solo algunas están pensadas para ello, y siempre con indicación y control.' },
        { q: '¿Cada cuánto debo revisarlas?', a: 'Al menos una vez al año, y antes si notas molestias, rojez o que ves peor. Una lentilla que molesta no debe seguir usándose.' },
      ],
    },
    en: {
      ficha: [['Duration', 'The first visit takes a little longer. Follow-up checks come after.'], ['Does it hurt?', 'No. At first you will feel the lens for a few minutes; that is normal.'], ['What to bring', 'Your glasses and, if you already wear lenses, the ones you use and their case.'], ['What you take away', 'Lenses that fit you, and we teach you how to put them in, take them out and care for them.']],
      senales: ['You want to leave your glasses for sport or everyday life.', 'You wear lenses and your eyes feel dry, red or tired.', 'You see worse with your lenses than with your glasses.', 'Nobody has checked how they fit for a long time.'],
      faq: [
        { q: 'Can I wear lenses if I have astigmatism or presbyopia?', a: 'In many cases, yes. There are toric lenses for astigmatism and multifocal lenses for presbyopia. During the fitting we find the one that suits you.' },
        { q: 'Can I sleep in my lenses?', a: 'As a rule, no. Sleeping in them raises the risk of infection. Only some are designed for it, and always with professional advice and follow-up.' },
        { q: 'How often should they be checked?', a: 'At least once a year, and sooner if you feel discomfort, see redness or your vision gets worse. A lens that bothers you should not be worn.' },
      ],
    },
    fr: {
      ficha: [['Durée', 'Le premier rendez-vous est un peu plus long. Des contrôles de suivi suivent.'], ['Est-ce douloureux ?', 'Non. Au début, vous sentirez la lentille quelques minutes ; c’est normal.'], ['À apporter', 'Vos lunettes et, si vous portez déjà des lentilles, celles-ci et leur étui.'], ['Ce que vous emportez', 'Des lentilles adaptées, et nous vous apprenons à les poser, les retirer et les entretenir.']],
      senales: ['Vous voulez quitter vos lunettes pour le sport ou le quotidien.', 'Vous portez des lentilles et vos yeux sont secs, rouges ou fatigués.', 'Vous voyez moins bien avec vos lentilles qu’avec vos lunettes.', 'Personne n’a vérifié leur adaptation depuis longtemps.'],
      faq: [
        { q: 'Puis-je porter des lentilles si j’ai de l’astigmatisme ou de la presbytie ?', a: 'Souvent, oui. Il existe des lentilles toriques pour l’astigmatisme et multifocales pour la presbytie. L’adaptation permet de trouver celle qui vous convient.' },
        { q: 'Puis-je dormir avec mes lentilles ?', a: 'En règle générale, non. Dormir avec augmente le risque d’infection. Seules certaines sont conçues pour cela, toujours sur indication et avec un suivi.' },
        { q: 'À quelle fréquence les faire contrôler ?', a: 'Au moins une fois par an, et plus tôt en cas de gêne, de rougeur ou de baisse de vision. Une lentille qui gêne ne doit pas être portée.' },
      ],
    },
    de: {
      ficha: [['Dauer', 'Der erste Termin dauert etwas länger. Danach folgen Kontrolltermine.'], ['Tut es weh?', 'Nein. Anfangs spüren Sie die Linse einige Minuten; das ist normal.'], ['Mitbringen', 'Ihre Brille und, falls Sie schon Linsen tragen, diese samt Behälter.'], ['Was Sie mitnehmen', 'Passende Linsen, und wir zeigen Ihnen Einsetzen, Herausnehmen und Pflege.']],
      senales: ['Sie möchten beim Sport oder im Alltag auf die Brille verzichten.', 'Sie tragen Linsen und Ihre Augen sind trocken, rot oder müde.', 'Mit Linsen sehen Sie schlechter als mit der Brille.', 'Der Sitz Ihrer Linsen wurde lange nicht kontrolliert.'],
      faq: [
        { q: 'Kann ich mit Hornhautverkrümmung oder Alterssichtigkeit Linsen tragen?', a: 'In vielen Fällen ja. Es gibt torische Linsen bei Hornhautverkrümmung und Mehrstärkenlinsen bei Alterssichtigkeit. Bei der Anpassung finden wir die passende.' },
        { q: 'Darf ich mit Linsen schlafen?', a: 'In der Regel nicht. Es erhöht das Infektionsrisiko. Nur manche Linsen sind dafür gedacht, und immer nach Empfehlung und mit Kontrolle.' },
        { q: 'Wie oft sollten sie kontrolliert werden?', a: 'Mindestens einmal im Jahr, früher bei Beschwerden, Rötung oder schlechterem Sehen. Eine Linse, die stört, sollte nicht getragen werden.' },
      ],
    },
  },
  tonometria: {
    es: {
      ficha: [['Duración', 'Unos minutos.'], ['¿Duele?', 'No. Es rápida y no molesta.'], ['Preparación', 'Ninguna. Si llevas lentillas, te diremos si hace falta quitarlas.'], ['Qué te llevas', 'Tu presión ocular registrada, para compararla en cada revisión.']],
      senales: ['Tienes más de 40 años.', 'Hay casos de glaucoma en tu familia.', 'Tienes miopía alta, diabetes o tensión arterial alta.', 'Usas colirios con corticoides de forma habitual.'],
      faq: [
        { q: '¿Qué es el glaucoma y por qué importa la presión?', a: 'El glaucoma daña poco a poco el nervio óptico y al principio no da síntomas. La presión alta dentro del ojo es uno de sus principales factores de riesgo. Por eso conviene medirla con regularidad.' },
        { q: '¿Una presión alta significa que tengo glaucoma?', a: 'No necesariamente. La tonometría es una prueba de control, no un diagnóstico. Si la presión sale alta o vemos algo que no está bien, te lo explicamos y te derivamos al oftalmólogo con un informe.' },
        { q: '¿Cada cuánto hay que medirla?', a: 'A partir de los 40, en cada revisión anual. Si tienes antecedentes familiares o factores de riesgo, con la frecuencia que te indiquemos.' },
      ],
    },
    en: {
      ficha: [['Duration', 'A few minutes.'], ['Does it hurt?', 'No. It is quick and comfortable.'], ['Preparation', 'None. If you wear lenses, we will tell you whether to take them out.'], ['What you take away', 'Your eye pressure on record, to compare at each check-up.']],
      senales: ['You are over 40.', 'There is glaucoma in your family.', 'You have high myopia, diabetes or high blood pressure.', 'You regularly use steroid eye drops.'],
      faq: [
        { q: 'What is glaucoma and why does pressure matter?', a: 'Glaucoma slowly damages the optic nerve and gives no symptoms at first. High pressure inside the eye is one of its main risk factors, which is why it is worth measuring regularly.' },
        { q: 'Does high pressure mean I have glaucoma?', a: 'Not necessarily. Tonometry is a screening test, not a diagnosis. If the pressure is high or we see something wrong, we explain it and refer you to an ophthalmologist with a report.' },
        { q: 'How often should it be measured?', a: 'From 40, at every yearly check-up. If you have a family history or risk factors, as often as we advise.' },
      ],
    },
    fr: {
      ficha: [['Durée', 'Quelques minutes.'], ['Est-ce douloureux ?', 'Non. C’est rapide et confortable.'], ['Préparation', 'Aucune. Si vous portez des lentilles, nous vous dirons s’il faut les retirer.'], ['Ce que vous emportez', 'Votre tension oculaire enregistrée, pour la comparer à chaque contrôle.']],
      senales: ['Vous avez plus de 40 ans.', 'Il y a des cas de glaucome dans votre famille.', 'Vous avez une forte myopie, du diabète ou de l’hypertension.', 'Vous utilisez souvent des collyres aux corticoïdes.'],
      faq: [
        { q: 'Qu’est-ce que le glaucome et pourquoi la tension compte-t-elle ?', a: 'Le glaucome abîme peu à peu le nerf optique, sans symptôme au début. Une tension élevée dans l’œil est l’un de ses principaux facteurs de risque : il vaut donc la peine de la mesurer régulièrement.' },
        { q: 'Une tension élevée veut-elle dire que j’ai un glaucome ?', a: 'Pas forcément. La tonométrie est un examen de dépistage, pas un diagnostic. Si la tension est élevée ou si quelque chose ne va pas, nous vous l’expliquons et vous orientons vers un ophtalmologiste avec un compte rendu.' },
        { q: 'À quelle fréquence la mesurer ?', a: 'Dès 40 ans, à chaque contrôle annuel. En cas d’antécédents familiaux ou de facteurs de risque, à la fréquence que nous vous indiquerons.' },
      ],
    },
    de: {
      ficha: [['Dauer', 'Wenige Minuten.'], ['Tut es weh?', 'Nein. Es geht schnell und ist angenehm.'], ['Vorbereitung', 'Keine. Tragen Sie Linsen, sagen wir Ihnen, ob Sie sie herausnehmen sollen.'], ['Was Sie mitnehmen', 'Ihr gespeicherter Augeninnendruck zum Vergleich bei jeder Kontrolle.']],
      senales: ['Sie sind über 40.', 'In Ihrer Familie gibt es Glaukom.', 'Sie haben starke Kurzsichtigkeit, Diabetes oder Bluthochdruck.', 'Sie verwenden regelmäßig kortisonhaltige Augentropfen.'],
      faq: [
        { q: 'Was ist ein Glaukom und warum zählt der Druck?', a: 'Ein Glaukom schädigt langsam den Sehnerv und macht anfangs keine Beschwerden. Erhöhter Augeninnendruck ist einer der wichtigsten Risikofaktoren. Deshalb lohnt es sich, ihn regelmäßig zu messen.' },
        { q: 'Heißt erhöhter Druck, dass ich ein Glaukom habe?', a: 'Nicht unbedingt. Die Tonometrie ist eine Vorsorgemessung, keine Diagnose. Ist der Druck erhöht oder fällt uns etwas auf, erklären wir es Ihnen und überweisen Sie mit einem Bericht an einen Augenarzt.' },
        { q: 'Wie oft sollte er gemessen werden?', a: 'Ab 40 bei jeder jährlichen Kontrolle. Bei familiärer Vorbelastung oder Risikofaktoren so oft, wie wir es empfehlen.' },
      ],
    },
  },
  biomicroscopia: {
    es: {
      ficha: [['Duración', 'Unos minutos.'], ['¿Duele?', 'No. Solo verás una luz.'], ['Preparación', 'Ninguna. Si llevas lentillas, ven con ellas puestas.'], ['Qué te llevas', 'El estado de la parte delantera de tu ojo, explicado.']],
      senales: ['Usas lentillas o quieres empezar a usarlas.', 'Notas el ojo seco, rojo, irritado o con arenilla.', 'Tienes los párpados inflamados o con costras.', 'Quieres comprobar que todo está bien en tu revisión.'],
      faq: [
        { q: '¿Para qué sirve la lámpara de hendidura?', a: 'Es un microscopio con una luz fina que nos deja ver con detalle párpados, córnea, conjuntiva, iris y cristalino. Así comprobamos la salud de la superficie del ojo.' },
        { q: '¿Es útil si tengo ojo seco?', a: 'Sí. Nos ayuda a ver el estado de la superficie del ojo y de la lágrima, y a orientarte con los cuidados adecuados.' },
        { q: '¿Y si se ve algo fuera de lo normal?', a: 'Te lo explicamos con calma y, si debe valorarlo un oftalmólogo, te derivamos con un informe.' },
      ],
    },
    en: {
      ficha: [['Duration', 'A few minutes.'], ['Does it hurt?', 'No. You will only see a light.'], ['Preparation', 'None. If you wear lenses, come with them in.'], ['What you take away', 'The condition of the front of your eye, explained.']],
      senales: ['You wear lenses or want to start.', 'Your eye feels dry, red, irritated or gritty.', 'Your eyelids are swollen or crusty.', 'You want to make sure everything is fine at your check-up.'],
      faq: [
        { q: 'What is the slit lamp for?', a: 'It is a microscope with a thin beam of light that lets us see the eyelids, cornea, conjunctiva, iris and lens in detail, to check the health of the eye’s surface.' },
        { q: 'Is it useful if I have dry eye?', a: 'Yes. It helps us see the state of the eye’s surface and tear film, and guide you to the right care.' },
        { q: 'What if something unusual shows up?', a: 'We explain it calmly and, if an ophthalmologist should assess it, refer you with a report.' },
      ],
    },
    fr: {
      ficha: [['Durée', 'Quelques minutes.'], ['Est-ce douloureux ?', 'Non. Vous verrez seulement une lumière.'], ['Préparation', 'Aucune. Si vous portez des lentilles, venez avec.'], ['Ce que vous emportez', 'L’état de l’avant de votre œil, expliqué.']],
      senales: ['Vous portez des lentilles ou voulez commencer.', 'Votre œil est sec, rouge, irrité ou vous gratte.', 'Vos paupières sont gonflées ou présentent des croûtes.', 'Vous voulez vérifier que tout va bien lors de votre contrôle.'],
      faq: [
        { q: 'À quoi sert la lampe à fente ?', a: 'C’est un microscope avec un fin faisceau de lumière qui permet d’observer en détail paupières, cornée, conjonctive, iris et cristallin, pour vérifier la santé de la surface de l’œil.' },
        { q: 'Est-ce utile en cas d’œil sec ?', a: 'Oui. Elle permet de voir l’état de la surface de l’œil et du film lacrymal, et de vous conseiller les bons soins.' },
        { q: 'Et si quelque chose d’anormal apparaît ?', a: 'Nous vous l’expliquons calmement et, si un ophtalmologiste doit l’évaluer, nous vous orientons avec un compte rendu.' },
      ],
    },
    de: {
      ficha: [['Dauer', 'Wenige Minuten.'], ['Tut es weh?', 'Nein. Sie sehen nur ein Licht.'], ['Vorbereitung', 'Keine. Wenn Sie Linsen tragen, kommen Sie mit eingesetzten Linsen.'], ['Was Sie mitnehmen', 'Den Zustand des vorderen Auges, verständlich erklärt.']],
      senales: ['Sie tragen Linsen oder möchten damit beginnen.', 'Ihr Auge ist trocken, rot, gereizt oder kratzt.', 'Ihre Lider sind geschwollen oder verkrustet.', 'Sie möchten bei der Kontrolle sichergehen, dass alles in Ordnung ist.'],
      faq: [
        { q: 'Wofür ist die Spaltlampe?', a: 'Sie ist ein Mikroskop mit einem feinen Lichtstrahl, mit dem wir Lider, Hornhaut, Bindehaut, Iris und Linse genau betrachten, um die Gesundheit der Augenoberfläche zu prüfen.' },
        { q: 'Hilft sie bei trockenen Augen?', a: 'Ja. Wir sehen den Zustand der Augenoberfläche und des Tränenfilms und können Sie zur richtigen Pflege beraten.' },
        { q: 'Und wenn etwas Ungewöhnliches auffällt?', a: 'Wir erklären es Ihnen in Ruhe und überweisen Sie, wenn ein Augenarzt es beurteilen sollte, mit einem Bericht.' },
      ],
    },
  },
  retinografia: {
    es: {
      ficha: [['Duración', 'Unos minutos.'], ['¿Duele?', 'No. Notarás un destello, como el flash de una cámara.'], ['Preparación', 'Normalmente ninguna. Si en tu caso hiciera falta dilatar la pupila, te lo diremos antes.'], ['Qué te llevas', 'La imagen de tu retina, guardada para compararla en cada revisión.']],
      senales: ['Tienes diabetes o tensión arterial alta.', 'Tienes miopía alta.', 'Ves destellos, moscas o sombras nuevas.', 'Quieres un control completo en tu revisión anual.'],
      faq: [
        { q: '¿Qué se ve en una retinografía?', a: 'La retina, el nervio óptico y los vasos sanguíneos del fondo del ojo. Tener la imagen guardada permite ver si algo cambia con el tiempo.' },
        { q: '¿Me la recomendáis si tengo diabetes?', a: 'Sí. En personas con diabetes o tensión alta es especialmente útil revisar la retina. El seguimiento médico lo marca siempre tu médico u oftalmólogo.' },
        { q: '¿Y si se ve algo raro?', a: 'Te lo explicamos y te derivamos al oftalmólogo con la imagen y un informe, para que llegues con toda la información.' },
      ],
    },
    en: {
      ficha: [['Duration', 'A few minutes.'], ['Does it hurt?', 'No. You will notice a flash, like a camera.'], ['Preparation', 'Usually none. If your pupil needs dilating, we will tell you beforehand.'], ['What you take away', 'An image of your retina, kept to compare at each check-up.']],
      senales: ['You have diabetes or high blood pressure.', 'You have high myopia.', 'You see new flashes, floaters or shadows.', 'You want a complete check at your yearly visit.'],
      faq: [
        { q: 'What does a retinography show?', a: 'The retina, the optic nerve and the blood vessels at the back of the eye. Keeping the image lets us see whether anything changes over time.' },
        { q: 'Is it recommended if I have diabetes?', a: 'Yes. For people with diabetes or high blood pressure, checking the retina is especially useful. Medical follow-up is always set by your doctor or ophthalmologist.' },
        { q: 'What if something looks wrong?', a: 'We explain it and refer you to an ophthalmologist with the image and a report, so you arrive with all the information.' },
      ],
    },
    fr: {
      ficha: [['Durée', 'Quelques minutes.'], ['Est-ce douloureux ?', 'Non. Vous verrez un éclair, comme un flash d’appareil photo.'], ['Préparation', 'En général aucune. S’il faut dilater la pupille, nous vous prévenons avant.'], ['Ce que vous emportez', 'L’image de votre rétine, conservée pour la comparer à chaque contrôle.']],
      senales: ['Vous avez du diabète ou de l’hypertension.', 'Vous avez une forte myopie.', 'Vous voyez de nouveaux éclairs, corps flottants ou ombres.', 'Vous voulez un contrôle complet lors de votre visite annuelle.'],
      faq: [
        { q: 'Que montre une rétinographie ?', a: 'La rétine, le nerf optique et les vaisseaux du fond de l’œil. Conserver l’image permet de voir si quelque chose change avec le temps.' },
        { q: 'Est-elle conseillée en cas de diabète ?', a: 'Oui. Chez les personnes diabétiques ou hypertendues, contrôler la rétine est particulièrement utile. Le suivi médical est toujours fixé par votre médecin ou ophtalmologiste.' },
        { q: 'Et si quelque chose semble anormal ?', a: 'Nous vous l’expliquons et vous orientons vers un ophtalmologiste avec l’image et un compte rendu, pour que vous arriviez avec toutes les informations.' },
      ],
    },
    de: {
      ficha: [['Dauer', 'Wenige Minuten.'], ['Tut es weh?', 'Nein. Sie bemerken einen Blitz wie bei einer Kamera.'], ['Vorbereitung', 'Meist keine. Muss die Pupille erweitert werden, sagen wir es Ihnen vorher.'], ['Was Sie mitnehmen', 'Ein Bild Ihrer Netzhaut, gespeichert zum Vergleich bei jeder Kontrolle.']],
      senales: ['Sie haben Diabetes oder Bluthochdruck.', 'Sie haben starke Kurzsichtigkeit.', 'Sie sehen neue Blitze, Mouches volantes oder Schatten.', 'Sie möchten eine vollständige Jahreskontrolle.'],
      faq: [
        { q: 'Was zeigt eine Netzhautfotografie?', a: 'Die Netzhaut, den Sehnerv und die Blutgefäße am Augenhintergrund. Mit dem gespeicherten Bild sehen wir, ob sich mit der Zeit etwas verändert.' },
        { q: 'Ist sie bei Diabetes zu empfehlen?', a: 'Ja. Bei Diabetes oder Bluthochdruck ist die Kontrolle der Netzhaut besonders sinnvoll. Die ärztliche Betreuung legt immer Ihr Arzt oder Augenarzt fest.' },
        { q: 'Und wenn etwas auffällt?', a: 'Wir erklären es Ihnen und überweisen Sie mit dem Bild und einem Bericht an einen Augenarzt, damit Sie mit allen Informationen dort ankommen.' },
      ],
    },
  },
  'carnet-conducir': {
    es: {
      ficha: [['Duración', 'Unos 30 minutos.'], ['¿Duele?', 'No.'], ['Qué traer', 'Tus gafas o lentillas, si las usas para conducir.'], ['Qué te llevas', 'Saber si ves bien para conducir y, si hace falta, tu graduación al día.']],
      senales: ['Vas a sacar el carnet por primera vez.', 'Te toca renovarlo pronto.', 'De noche te deslumbran las luces o ves peor.', 'Te cuesta leer las señales a tiempo.'],
      faq: [
        { q: '¿Esta revisión sustituye al reconocimiento oficial?', a: 'No. El certificado para sacar o renovar el carnet lo expide un centro de reconocimiento de conductores. Nuestra revisión te prepara para ir con la vista al día y sin sorpresas.' },
        { q: '¿Qué pasa si necesito gafas para conducir?', a: 'Te lo decimos con claridad y te ayudamos a elegirlas. Si te las indican en el reconocimiento, deberás llevarlas siempre al volante.' },
        { q: '¿Y si de noche veo peor?', a: 'Es una consulta muy habitual. Revisamos tu graduación y te aconsejamos lentes que reducen los reflejos para conducir de noche con más comodidad.' },
      ],
    },
    en: {
      ficha: [['Duration', 'About 30 minutes.'], ['Does it hurt?', 'No.'], ['What to bring', 'Your glasses or lenses, if you use them to drive.'], ['What you take away', 'Knowing whether you see well enough to drive and, if needed, an up-to-date prescription.']],
      senales: ['You are getting your licence for the first time.', 'Your renewal is coming up.', 'Headlights dazzle you at night or you see worse.', 'You struggle to read road signs in time.'],
      faq: [
        { q: 'Does this replace the official medical check?', a: 'No. The certificate to get or renew your licence is issued by an official drivers’ medical centre. Our check prepares you to go with your eyesight up to date and no surprises.' },
        { q: 'What if I need glasses to drive?', a: 'We tell you clearly and help you choose them. If the medical centre requires them, you must always wear them when driving.' },
        { q: 'What if I see worse at night?', a: 'It is a very common concern. We check your prescription and advise on lenses that reduce glare for more comfortable night driving.' },
      ],
    },
    fr: {
      ficha: [['Durée', 'Environ 30 minutes.'], ['Est-ce douloureux ?', 'Non.'], ['À apporter', 'Vos lunettes ou lentilles, si vous les portez pour conduire.'], ['Ce que vous emportez', 'Savoir si vous voyez bien pour conduire et, si besoin, une correction à jour.']],
      senales: ['Vous passez le permis pour la première fois.', 'Votre renouvellement approche.', 'La nuit, les phares vous éblouissent ou vous voyez moins bien.', 'Vous avez du mal à lire les panneaux à temps.'],
      faq: [
        { q: 'Ce contrôle remplace-t-il la visite médicale officielle ?', a: 'Non. Le certificat pour obtenir ou renouveler le permis est délivré par un centre agréé de contrôle des conducteurs. Notre contrôle vous y prépare, la vue à jour et sans surprise.' },
        { q: 'Et si j’ai besoin de lunettes pour conduire ?', a: 'Nous vous le disons clairement et vous aidons à les choisir. Si le centre les exige, vous devrez toujours les porter au volant.' },
        { q: 'Et si je vois moins bien la nuit ?', a: 'C’est une demande très fréquente. Nous vérifions votre correction et vous conseillons des verres qui réduisent les reflets pour conduire la nuit plus confortablement.' },
      ],
    },
    de: {
      ficha: [['Dauer', 'Etwa 30 Minuten.'], ['Tut es weh?', 'Nein.'], ['Mitbringen', 'Ihre Brille oder Linsen, wenn Sie damit fahren.'], ['Was Sie mitnehmen', 'Gewissheit, ob Sie gut genug zum Fahren sehen, und bei Bedarf aktuelle Werte.']],
      senales: ['Sie machen zum ersten Mal den Führerschein.', 'Ihre Verlängerung steht bevor.', 'Nachts blenden Sie Scheinwerfer oder Sie sehen schlechter.', 'Sie lesen Verkehrsschilder nur schwer rechtzeitig.'],
      faq: [
        { q: 'Ersetzt dieser Test die amtliche Untersuchung?', a: 'Nein. Das Attest für Erwerb oder Verlängerung des Führerscheins stellt ein zugelassenes Untersuchungszentrum für Fahrer aus. Unser Test bereitet Sie darauf vor, mit aktuellen Werten und ohne Überraschungen.' },
        { q: 'Was, wenn ich zum Fahren eine Brille brauche?', a: 'Wir sagen es Ihnen klar und helfen bei der Auswahl. Wird sie bei der Untersuchung vorgeschrieben, müssen Sie sie beim Fahren immer tragen.' },
        { q: 'Und wenn ich nachts schlechter sehe?', a: 'Das ist ein sehr häufiges Anliegen. Wir prüfen Ihre Werte und beraten Sie zu Gläsern, die Blendung verringern, für entspannteres Fahren bei Nacht.' },
      ],
    },
  },
};
