/**
 * Cartera de servicios (pieza «Directorio» de las aplicaciones de marca):
 * 01 Examen visual · 02 Adaptación de lentes de contacto · 03 Tonometría · 04 Biomicroscopía · 05 Retinografía,
 * más 06 Revisión para el carnet de conducir (servicio del sistema de citas).
 * Una sola plantilla (VistaServicio) para los seis; aquí solo cambia la información.
 * Textos divulgativos y generales: pendientes de validar por Almudena.
 */
import type { Idioma } from './i18n';

export interface TextoServicio {
  nombre: string;
  corto: string;
  lead: string;
  que: { t: string; p: string };
  pasos: { t: string; p: string }[];
  cuando: { t: string; p: string };
}
export interface Servicio { id: string; color: string; textos: Record<Idioma, TextoServicio> }

export const servicios: Servicio[] = [
  {
    id: 'examen-visual',
    color: 'oceano',
    textos: {
      es: {
        nombre: 'Examen visual',
        corto: 'Tu graduación, de lejos y de cerca.',
        lead: 'Comprobamos cómo ves con cada ojo y con los dos a la vez, y medimos tu graduación. Es el punto de partida de unas gafas o unas lentillas bien hechas.',
        que: { t: 'En qué consiste', p: 'Medimos tu agudeza visual y tu graduación, de lejos y de cerca, y revisamos cómo trabajan tus dos ojos juntos. Con eso sabemos qué necesitas y te lo explicamos con claridad.' },
        pasos: [
          { t: 'Hablamos', p: 'Cómo ves, qué te molesta y para qué usas la vista cada día.' },
          { t: 'Medimos', p: 'Agudeza visual y graduación, de lejos y de cerca.' },
          { t: 'Te explicamos', p: 'Qué graduación tienes y qué opciones hay para ti.' },
        ],
        cuando: { t: '¿Cuándo hacértelo?', p: 'Si ves borroso de lejos, te cuesta leer de cerca, se te cansa la vista con las pantallas o hace tiempo que no te revisas.' },
      },
      en: {
        nombre: 'Eye test',
        corto: 'Your prescription, near and far.',
        lead: 'We check how you see with each eye and with both together, and measure your prescription. It is the starting point for well-made glasses or contact lenses.',
        que: { t: 'What it involves', p: 'We measure your visual acuity and your prescription, for distance and near, and check how your two eyes work together. That tells us what you need, and we explain it clearly.' },
        pasos: [
          { t: 'We talk', p: 'How you see, what bothers you and how you use your eyes every day.' },
          { t: 'We measure', p: 'Visual acuity and prescription, for distance and near.' },
          { t: 'We explain', p: 'Your prescription and the options that suit you.' },
        ],
        cuando: { t: 'When should you have one?', p: 'If distant things look blurry, reading up close is harder, screens tire your eyes or it has been a while since your last check.' },
      },
      fr: {
        nombre: 'Examen de la vue',
        corto: 'Votre correction, de loin et de près.',
        lead: 'Nous vérifions comment vous voyez avec chaque œil et avec les deux ensemble, et nous mesurons votre correction. C’est le point de départ de lunettes ou de lentilles bien faites.',
        que: { t: 'En quoi cela consiste', p: 'Nous mesurons votre acuité visuelle et votre correction, de loin et de près, et nous vérifions comment vos deux yeux travaillent ensemble. Nous savons ainsi ce dont vous avez besoin, et nous vous l’expliquons clairement.' },
        pasos: [
          { t: 'Nous échangeons', p: 'Comment vous voyez, ce qui vous gêne et l’usage que vous faites de vos yeux.' },
          { t: 'Nous mesurons', p: 'Acuité visuelle et correction, de loin et de près.' },
          { t: 'Nous expliquons', p: 'Votre correction et les solutions adaptées à vous.' },
        ],
        cuando: { t: 'Quand le faire ?', p: 'Si vous voyez flou de loin, si lire de près devient difficile, si les écrans fatiguent vos yeux ou si votre dernier contrôle date.' },
      },
      de: {
        nombre: 'Sehtest',
        corto: 'Ihre Sehstärke, in der Ferne und in der Nähe.',
        lead: 'Wir prüfen, wie Sie mit jedem Auge und mit beiden zusammen sehen, und bestimmen Ihre Sehstärke. Das ist die Grundlage für gut gemachte Brillen oder Kontaktlinsen.',
        que: { t: 'Was dazugehört', p: 'Wir messen Ihre Sehschärfe und Ihre Sehstärke für Ferne und Nähe und prüfen, wie Ihre beiden Augen zusammenarbeiten. So wissen wir, was Sie brauchen, und erklären es Ihnen verständlich.' },
        pasos: [
          { t: 'Gespräch', p: 'Wie Sie sehen, was Sie stört und wofür Sie Ihre Augen täglich brauchen.' },
          { t: 'Messung', p: 'Sehschärfe und Sehstärke, in der Ferne und in der Nähe.' },
          { t: 'Beratung', p: 'Ihre Werte und die passenden Möglichkeiten für Sie.' },
        ],
        cuando: { t: 'Wann ist ein Sehtest sinnvoll?', p: 'Wenn Sie in der Ferne unscharf sehen, das Lesen schwerer fällt, Bildschirme Ihre Augen ermüden oder Ihr letzter Test länger her ist.' },
      },
    },
  },
  {
    id: 'lentes-contacto',
    color: 'esmeralda',
    textos: {
      es: {
        nombre: 'Adaptación de lentes de contacto',
        corto: 'La lentilla que va con tu ojo y con tu día.',
        lead: 'Elegimos contigo el tipo de lentilla que mejor se adapta a tu ojo y a tu forma de vida, y te enseñamos a ponértela, quitártela y cuidarla.',
        que: { t: 'En qué consiste', p: 'Medimos tu graduación y la forma de tu ojo, probamos lentillas y comprobamos cómo se asientan y cómo ves con ellas. Así llevas las que te van bien, no unas cualesquiera.' },
        pasos: [
          { t: 'Medimos', p: 'Tu graduación y la forma de la superficie de tu ojo.' },
          { t: 'Probamos', p: 'Lentillas de prueba para ver cómo se asientan y cómo ves.' },
          { t: 'Te enseñamos', p: 'A ponértelas, quitártelas y mantenerlas limpias.' },
        ],
        cuando: { t: '¿Para quién?', p: 'Para quien quiere empezar a usar lentillas, cambiar de tipo o lleva unas que no le terminan de convencer.' },
      },
      en: {
        nombre: 'Contact lens fitting',
        corto: 'The lens that suits your eye and your day.',
        lead: 'Together we choose the type of lens that best suits your eye and your lifestyle, and we show you how to put it in, take it out and look after it.',
        que: { t: 'What it involves', p: 'We measure your prescription and the shape of your eye, try lenses on and check how they sit and how you see with them. So you wear the ones that suit you, not just any.' },
        pasos: [
          { t: 'We measure', p: 'Your prescription and the shape of the front of your eye.' },
          { t: 'We try', p: 'Trial lenses to see how they sit and how you see.' },
          { t: 'We teach you', p: 'How to put them in, take them out and keep them clean.' },
        ],
        cuando: { t: 'Who is it for?', p: 'Anyone who wants to start wearing contact lenses, switch to another type or is not happy with the ones they have.' },
      },
      fr: {
        nombre: 'Adaptation de lentilles de contact',
        corto: 'La lentille faite pour votre œil et votre quotidien.',
        lead: 'Nous choisissons avec vous le type de lentille le mieux adapté à votre œil et à votre mode de vie, et nous vous apprenons à la poser, la retirer et l’entretenir.',
        que: { t: 'En quoi cela consiste', p: 'Nous mesurons votre correction et la forme de votre œil, nous essayons des lentilles et vérifions leur tenue et votre vision. Vous portez ainsi celles qui vous conviennent.' },
        pasos: [
          { t: 'Nous mesurons', p: 'Votre correction et la forme de la surface de votre œil.' },
          { t: 'Nous essayons', p: 'Des lentilles d’essai pour vérifier leur tenue et votre vision.' },
          { t: 'Nous vous apprenons', p: 'À les poser, les retirer et les garder propres.' },
        ],
        cuando: { t: 'Pour qui ?', p: 'Pour qui veut commencer à porter des lentilles, changer de type ou n’est pas satisfait des siennes.' },
      },
      de: {
        nombre: 'Kontaktlinsenanpassung',
        corto: 'Die Linse, die zu Ihrem Auge und Ihrem Alltag passt.',
        lead: 'Gemeinsam wählen wir die Linsenart, die am besten zu Ihrem Auge und Ihrem Alltag passt, und zeigen Ihnen, wie Sie sie einsetzen, herausnehmen und pflegen.',
        que: { t: 'Was dazugehört', p: 'Wir messen Ihre Sehstärke und die Form Ihres Auges, probieren Linsen aus und prüfen Sitz und Sehqualität. So tragen Sie Linsen, die wirklich zu Ihnen passen.' },
        pasos: [
          { t: 'Messung', p: 'Ihre Sehstärke und die Form der Augenoberfläche.' },
          { t: 'Anprobe', p: 'Probelinsen, um Sitz und Sehqualität zu prüfen.' },
          { t: 'Einweisung', p: 'Einsetzen, Herausnehmen und richtige Pflege.' },
        ],
        cuando: { t: 'Für wen?', p: 'Für alle, die mit Kontaktlinsen beginnen, die Linsenart wechseln möchten oder mit ihren jetzigen nicht zufrieden sind.' },
      },
    },
  },
  {
    id: 'tonometria',
    color: 'avellana',
    textos: {
      es: {
        nombre: 'Tonometría',
        corto: 'La presión de tu ojo, en segundos.',
        lead: 'Medimos la presión del interior del ojo. Es una prueba rápida e indolora, y una de las que se usan para vigilar el glaucoma.',
        que: { t: 'En qué consiste', p: 'La tonometría mide la presión intraocular. Hacerla con regularidad permite comparar los resultados de una revisión a otra y detectar cambios a tiempo.' },
        pasos: [
          { t: 'Rápida', p: 'Unos segundos por ojo.' },
          { t: 'Sin dolor', p: 'Solo tienes que mirar a un punto y quedarte quieto.' },
          { t: 'Con registro', p: 'Guardamos el resultado para compararlo en tus próximas revisiones.' },
        ],
        cuando: { t: '¿Cuándo hacértela?', p: 'Conviene incluirla en tus revisiones, sobre todo a partir de los 40 años o si hay antecedentes de glaucoma en tu familia.' },
      },
      en: {
        nombre: 'Tonometry',
        corto: 'Your eye pressure, in seconds.',
        lead: 'We measure the pressure inside the eye. It is a quick, painless test and one of those used to monitor glaucoma.',
        que: { t: 'What it involves', p: 'Tonometry measures intraocular pressure. Having it done regularly lets us compare results from one check-up to the next and spot changes in time.' },
        pasos: [
          { t: 'Quick', p: 'A few seconds per eye.' },
          { t: 'Painless', p: 'You just look at a point and keep still.' },
          { t: 'Recorded', p: 'We keep the result to compare it at your next check-ups.' },
        ],
        cuando: { t: 'When should you have it?', p: 'It is worth including in your check-ups, especially from the age of 40 or if glaucoma runs in your family.' },
      },
      fr: {
        nombre: 'Tonométrie',
        corto: 'La pression de votre œil, en quelques secondes.',
        lead: 'Nous mesurons la pression à l’intérieur de l’œil. C’est un examen rapide et indolore, et l’un de ceux utilisés pour surveiller le glaucome.',
        que: { t: 'En quoi cela consiste', p: 'La tonométrie mesure la pression intraoculaire. La faire régulièrement permet de comparer les résultats d’un contrôle à l’autre et de repérer les changements à temps.' },
        pasos: [
          { t: 'Rapide', p: 'Quelques secondes par œil.' },
          { t: 'Indolore', p: 'Il suffit de fixer un point sans bouger.' },
          { t: 'Enregistrée', p: 'Nous gardons le résultat pour le comparer lors de vos prochains contrôles.' },
        ],
        cuando: { t: 'Quand la faire ?', p: 'Il est conseillé de l’inclure dans vos contrôles, surtout à partir de 40 ans ou en cas d’antécédents familiaux de glaucome.' },
      },
      de: {
        nombre: 'Tonometrie',
        corto: 'Ihr Augeninnendruck, in Sekunden.',
        lead: 'Wir messen den Druck im Inneren des Auges. Die Messung ist schnell und schmerzfrei und eine der Untersuchungen, mit denen ein Glaukom überwacht wird.',
        que: { t: 'Was dazugehört', p: 'Die Tonometrie misst den Augeninnendruck. Regelmäßig durchgeführt, lassen sich die Werte von Termin zu Termin vergleichen und Veränderungen rechtzeitig erkennen.' },
        pasos: [
          { t: 'Schnell', p: 'Wenige Sekunden pro Auge.' },
          { t: 'Schmerzfrei', p: 'Sie schauen nur auf einen Punkt und halten still.' },
          { t: 'Dokumentiert', p: 'Wir speichern den Wert für Ihre nächsten Termine.' },
        ],
        cuando: { t: 'Wann ist sie sinnvoll?', p: 'Als Teil Ihrer Kontrollen, besonders ab 40 Jahren oder wenn Glaukom in Ihrer Familie vorkommt.' },
      },
    },
  },
  {
    id: 'biomicroscopia',
    color: 'esmeralda',
    textos: {
      es: {
        nombre: 'Biomicroscopía',
        corto: 'La parte delantera del ojo, de cerca.',
        lead: 'Con la lámpara de hendidura, un microscopio con luz, observamos de cerca párpados, córnea, conjuntiva, iris y cristalino.',
        que: { t: 'En qué consiste', p: 'La biomicroscopía nos deja ver con detalle la superficie y la parte delantera del ojo. Es imprescindible para adaptar lentillas y para comprobar que todo está en orden.' },
        pasos: [
          { t: 'Cómodo', p: 'Apoyas la barbilla y la frente, y miras al frente.' },
          { t: 'Con luz', p: 'Un haz de luz fino recorre la parte delantera del ojo.' },
          { t: 'Al detalle', p: 'Revisamos párpados, córnea, conjuntiva, iris y cristalino.' },
        ],
        cuando: { t: '¿Cuándo se hace?', p: 'En la adaptación y el seguimiento de lentillas, y cuando notas el ojo rojo, irritado o con molestias.' },
      },
      en: {
        nombre: 'Slit-lamp examination',
        corto: 'The front of the eye, up close.',
        lead: 'With the slit lamp, a microscope with a light, we take a close look at the eyelids, cornea, conjunctiva, iris and lens.',
        que: { t: 'What it involves', p: 'Biomicroscopy lets us see the surface and front of the eye in detail. It is essential for fitting contact lenses and for checking that everything is in order.' },
        pasos: [
          { t: 'Comfortable', p: 'You rest your chin and forehead and look straight ahead.' },
          { t: 'With light', p: 'A thin beam of light scans the front of the eye.' },
          { t: 'In detail', p: 'We check the eyelids, cornea, conjunctiva, iris and lens.' },
        ],
        cuando: { t: 'When is it done?', p: 'When fitting and following up contact lenses, and when your eye feels red, irritated or uncomfortable.' },
      },
      fr: {
        nombre: 'Biomicroscopie',
        corto: 'L’avant de l’œil, de près.',
        lead: 'Avec la lampe à fente, un microscope équipé d’une lumière, nous observons de près les paupières, la cornée, la conjonctive, l’iris et le cristallin.',
        que: { t: 'En quoi cela consiste', p: 'La biomicroscopie permet de voir en détail la surface et l’avant de l’œil. Elle est indispensable pour adapter des lentilles et vérifier que tout va bien.' },
        pasos: [
          { t: 'Confortable', p: 'Vous posez le menton et le front et regardez droit devant.' },
          { t: 'Avec la lumière', p: 'Un fin faisceau lumineux parcourt l’avant de l’œil.' },
          { t: 'En détail', p: 'Paupières, cornée, conjonctive, iris et cristallin.' },
        ],
        cuando: { t: 'Quand est-elle faite ?', p: 'Lors de l’adaptation et du suivi des lentilles, et quand votre œil est rouge, irrité ou vous gêne.' },
      },
      de: {
        nombre: 'Spaltlampenuntersuchung',
        corto: 'Der vordere Teil des Auges, ganz nah.',
        lead: 'Mit der Spaltlampe, einem Mikroskop mit Lichtquelle, betrachten wir Lider, Hornhaut, Bindehaut, Iris und Linse aus der Nähe.',
        que: { t: 'Was dazugehört', p: 'Die Biomikroskopie zeigt die Oberfläche und den vorderen Teil des Auges im Detail. Sie ist unverzichtbar bei der Kontaktlinsenanpassung und um zu prüfen, ob alles in Ordnung ist.' },
        pasos: [
          { t: 'Bequem', p: 'Kinn und Stirn anlehnen und geradeaus schauen.' },
          { t: 'Mit Licht', p: 'Ein feiner Lichtstrahl fährt über den vorderen Augenabschnitt.' },
          { t: 'Im Detail', p: 'Lider, Hornhaut, Bindehaut, Iris und Linse.' },
        ],
        cuando: { t: 'Wann wird sie gemacht?', p: 'Bei der Anpassung und Kontrolle von Kontaktlinsen und wenn Ihr Auge rot, gereizt oder unangenehm ist.' },
      },
    },
  },
  {
    id: 'retinografia',
    color: 'oceano',
    textos: {
      es: {
        nombre: 'Retinografía',
        corto: 'Una foto del fondo de tu ojo.',
        lead: 'Fotografiamos el fondo del ojo: la retina, el nervio óptico y sus vasos sanguíneos. La imagen queda guardada en tu ficha.',
        que: { t: 'En qué consiste', p: 'La retinografía es una fotografía de la retina. Guardarla permite compararla con la de tu próxima revisión y ver si algo ha cambiado.' },
        pasos: [
          { t: 'Miras', p: 'Apoyas la cara en el equipo y miras a un punto de luz.' },
          { t: 'Un destello', p: 'Se toma la foto en un instante, sin contacto con el ojo.' },
          { t: 'Lo vemos juntos', p: 'Te enseñamos la imagen y queda guardada en tu ficha.' },
        ],
        cuando: { t: '¿Cuándo hacértela?', p: 'Es una buena prueba para incluir en tus revisiones y para seguir la evolución de tu vista con el paso de los años.' },
      },
      en: {
        nombre: 'Retinography',
        corto: 'A photo of the back of your eye.',
        lead: 'We photograph the back of the eye: the retina, the optic nerve and its blood vessels. The image is kept in your record.',
        que: { t: 'What it involves', p: 'Retinography is a photograph of the retina. Keeping it lets us compare it with your next check-up and see whether anything has changed.' },
        pasos: [
          { t: 'You look', p: 'You rest your face on the device and look at a point of light.' },
          { t: 'One flash', p: 'The photo is taken in an instant, without touching the eye.' },
          { t: 'We look together', p: 'We show you the image and keep it in your record.' },
        ],
        cuando: { t: 'When should you have it?', p: 'It is a good test to include in your check-ups and to follow how your eyes change over the years.' },
      },
      fr: {
        nombre: 'Rétinographie',
        corto: 'Une photo du fond de votre œil.',
        lead: 'Nous photographions le fond de l’œil : la rétine, le nerf optique et ses vaisseaux sanguins. L’image est conservée dans votre dossier.',
        que: { t: 'En quoi cela consiste', p: 'La rétinographie est une photographie de la rétine. La conserver permet de la comparer à celle de votre prochain contrôle et de voir si quelque chose a changé.' },
        pasos: [
          { t: 'Vous regardez', p: 'Vous posez le visage sur l’appareil et fixez un point lumineux.' },
          { t: 'Un flash', p: 'La photo est prise en un instant, sans contact avec l’œil.' },
          { t: 'Nous regardons ensemble', p: 'Nous vous montrons l’image et la gardons dans votre dossier.' },
        ],
        cuando: { t: 'Quand la faire ?', p: 'C’est un bon examen à inclure dans vos contrôles pour suivre l’évolution de votre vue au fil des années.' },
      },
      de: {
        nombre: 'Netzhautfotografie',
        corto: 'Ein Foto Ihres Augenhintergrunds.',
        lead: 'Wir fotografieren den Augenhintergrund: Netzhaut, Sehnerv und Blutgefäße. Das Bild wird in Ihrer Kartei gespeichert.',
        que: { t: 'Was dazugehört', p: 'Die Retinografie ist ein Foto der Netzhaut. So können wir es mit dem nächsten Termin vergleichen und sehen, ob sich etwas verändert hat.' },
        pasos: [
          { t: 'Hinschauen', p: 'Sie lehnen das Gesicht an das Gerät und schauen auf einen Lichtpunkt.' },
          { t: 'Ein Blitz', p: 'Das Foto entsteht in einem Augenblick, ohne das Auge zu berühren.' },
          { t: 'Gemeinsam ansehen', p: 'Wir zeigen Ihnen das Bild und speichern es in Ihrer Kartei.' },
        ],
        cuando: { t: 'Wann ist sie sinnvoll?', p: 'Als Teil Ihrer Kontrollen, um die Entwicklung Ihrer Augen über die Jahre zu verfolgen.' },
      },
    },
  },
  {
    id: 'carnet-conducir',
    color: 'avellana',
    textos: {
      es: {
        nombre: 'Revisión para el carnet de conducir',
        corto: 'Tu vista, lista para la carretera.',
        lead: 'Pide cita para revisar tu vista antes de sacar o renovar el carnet de conducir, y sal sabiendo si necesitas gafas o lentillas al volante.',
        que: { t: 'En qué consiste', p: 'Comprobamos tu agudeza visual y tu graduación para saber cómo ves de lejos, que es lo que más cuenta al conducir, y si te conviene llevar corrección al volante.' },
        pasos: [
          { t: 'Pides cita', p: 'Online o por teléfono, eligiendo el servicio del carnet de conducir.' },
          { t: 'Te revisamos', p: 'Agudeza visual y graduación, con cada ojo y con los dos.' },
          { t: 'Sales sabiendo', p: 'Si ves bien para conducir o si necesitas gafas o lentillas.' },
        ],
        cuando: { t: '¿Cuándo hacértela?', p: 'Antes de sacar el carnet o cuando se acerque la fecha de renovación. Y si notas que de noche ves peor al volante, no esperes.' },
      },
      en: {
        nombre: 'Driving licence eye test',
        corto: 'Your eyes, ready for the road.',
        lead: 'Book an eye check before getting or renewing your driving licence, and leave knowing whether you need glasses or contact lenses to drive.',
        que: { t: 'What it involves', p: 'We check your visual acuity and prescription to see how well you see at a distance, which matters most when driving, and whether you should wear correction behind the wheel.' },
        pasos: [
          { t: 'Book', p: 'Online or by phone, choosing the driving licence service.' },
          { t: 'We check', p: 'Visual acuity and prescription, with each eye and with both.' },
          { t: 'You know', p: 'Whether your sight is fine for driving or you need glasses or lenses.' },
        ],
        cuando: { t: 'When should you have it?', p: 'Before getting your licence or when the renewal date is near. And if you see worse when driving at night, don’t wait.' },
      },
      fr: {
        nombre: 'Examen de la vue pour le permis de conduire',
        corto: 'Votre vue, prête pour la route.',
        lead: 'Prenez rendez-vous pour contrôler votre vue avant d’obtenir ou de renouveler votre permis de conduire, et repartez en sachant si vous avez besoin de lunettes ou de lentilles au volant.',
        que: { t: 'En quoi cela consiste', p: 'Nous vérifions votre acuité visuelle et votre correction pour savoir comment vous voyez de loin, ce qui compte le plus au volant, et s’il vaut mieux conduire avec une correction.' },
        pasos: [
          { t: 'Rendez-vous', p: 'En ligne ou par téléphone, en choisissant le service permis de conduire.' },
          { t: 'Contrôle', p: 'Acuité visuelle et correction, avec chaque œil et les deux.' },
          { t: 'Vous savez', p: 'Si votre vue convient pour conduire ou s’il vous faut des lunettes ou des lentilles.' },
        ],
        cuando: { t: 'Quand le faire ?', p: 'Avant de passer le permis ou à l’approche du renouvellement. Et si vous voyez moins bien en conduisant de nuit, n’attendez pas.' },
      },
      de: {
        nombre: 'Sehtest für den Führerschein',
        corto: 'Ihre Augen, bereit für die Straße.',
        lead: 'Vereinbaren Sie einen Sehtest, bevor Sie den Führerschein machen oder verlängern, und wissen Sie danach, ob Sie zum Fahren eine Brille oder Kontaktlinsen brauchen.',
        que: { t: 'Was dazugehört', p: 'Wir prüfen Ihre Sehschärfe und Sehstärke, vor allem in der Ferne, worauf es beim Fahren ankommt, und ob Sie am Steuer eine Korrektur tragen sollten.' },
        pasos: [
          { t: 'Termin', p: 'Online oder telefonisch, mit der Leistung Führerschein.' },
          { t: 'Prüfung', p: 'Sehschärfe und Sehstärke, mit jedem Auge und mit beiden.' },
          { t: 'Klarheit', p: 'Ob Ihre Sehkraft zum Fahren reicht oder Sie Brille oder Linsen brauchen.' },
        ],
        cuando: { t: 'Wann ist er sinnvoll?', p: 'Vor der Führerscheinprüfung oder wenn die Verlängerung ansteht. Und wenn Sie nachts am Steuer schlechter sehen, warten Sie nicht.' },
      },
    },
  },
];
