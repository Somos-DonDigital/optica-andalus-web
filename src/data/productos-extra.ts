import type { Idioma } from './i18n';

/**
 * Ficha de cada familia de productos (filas en estilo directorio) y textos de la página.
 * Pendiente de validar con Almudena: tipos de cristales y de lentillas que trabaja.
 */
export const PR_UI: Record<Idioma, { llamanos: string; pregunta: string; escribenos: string; consulta: string }> = {
  es: { llamanos: 'o llámanos al', pregunta: '¿Buscas un modelo o una marca en concreto?', escribenos: 'Escríbenos', consulta: 'Pregunta por este producto' },
  en: { llamanos: 'or call us on', pregunta: 'Looking for a specific model or brand?', escribenos: 'Write to us', consulta: 'Ask about this product' },
  fr: { llamanos: 'ou appelez-nous au', pregunta: 'Vous cherchez un modèle ou une marque en particulier ?', escribenos: 'Écrivez-nous', consulta: 'Demander ce produit' },
  de: { llamanos: 'oder rufen Sie uns an:', pregunta: 'Suchen Sie ein bestimmtes Modell oder eine Marke?', escribenos: 'Schreiben Sie uns', consulta: 'Nach diesem Produkt fragen' },
};

type Fila = [string, string];
export const PR_FILAS: Record<string, Record<Idioma, Fila[]>> = {
  'gafas-graduadas': {
    es: [['Para', 'Miopía, hipermetropía, astigmatismo y vista cansada'], ['Cristales', 'Monofocales y progresivos, hechos a tu graduación'], ['Incluye', 'Revisión de la vista, toma de medidas y ajuste de la montura']],
    en: [['For', 'Short-sight, long-sight, astigmatism and presbyopia'], ['Lenses', 'Single-vision and progressive, made to your prescription'], ['Includes', 'Eye test, measurements and frame fitting']],
    fr: [['Pour', 'Myopie, hypermétropie, astigmatisme et presbytie'], ['Verres', 'Unifocaux et progressifs, faits à votre correction'], ['Comprend', 'Examen de la vue, prise de mesures et ajustage de la monture']],
    de: [['Für', 'Kurz- und Weitsichtigkeit, Astigmatismus und Alterssichtigkeit'], ['Gläser', 'Einstärken- und Gleitsichtgläser nach Ihrer Sehstärke'], ['Inklusive', 'Sehtest, Vermessung und Anpassung der Fassung']],
  },
  'gafas-sol': {
    es: [['Protección', 'Filtro solar UV y marcado CE'], ['Graduadas', 'También con tu graduación'], ['Ajuste', 'Te las ajustamos en la óptica para que no se muevan']],
    en: [['Protection', 'UV filter and CE marking'], ['Prescription', 'Also available with your prescription'], ['Fitting', 'We adjust them in store so they stay in place']],
    fr: [['Protection', 'Filtre UV et marquage CE'], ['À votre vue', 'Aussi avec votre correction'], ['Ajustage', 'Nous les ajustons en boutique pour qu’elles tiennent bien']],
    de: [['Schutz', 'UV-Filter und CE-Kennzeichnung'], ['Mit Sehstärke', 'Auch mit Ihrer Sehstärke erhältlich'], ['Anpassung', 'Wir passen sie im Geschäft an, damit sie gut sitzen']],
  },
  lentillas: {
    es: [['Adaptación', 'Prueba y seguimiento con Almudena, optometrista'], ['Lentillas', 'De uso diario o mensual, según tus ojos y tu rutina'], ['Mantenimiento', 'Líquidos y estuches para cuidarlas']],
    en: [['Fitting', 'Trial and follow-up with Almudena, optometrist'], ['Lenses', 'Daily or monthly, to suit your eyes and routine'], ['Care', 'Solutions and cases to look after them']],
    fr: [['Adaptation', 'Essai et suivi avec Almudena, optométriste'], ['Lentilles', 'Journalières ou mensuelles, selon vos yeux et votre rythme'], ['Entretien', 'Solutions et étuis pour en prendre soin']],
    de: [['Anpassung', 'Probe und Nachkontrolle mit Almudena, Optometristin'], ['Linsen', 'Tages- oder Monatslinsen, passend zu Ihren Augen'], ['Pflege', 'Pflegemittel und Behälter']],
  },
  accesorios: {
    es: [['Estuches', 'Rígidos y blandos, con la marca de la óptica'], ['Gamuzas', 'De microfibra, para limpiar sin rayar'], ['Fundas', 'Para llevar tus gafas protegidas a todas partes']],
    en: [['Cases', 'Hard and soft, with the optician’s brand'], ['Cloths', 'Microfibre, to clean without scratching'], ['Pouches', 'To keep your glasses protected wherever you go']],
    fr: [['Étuis', 'Rigides et souples, à la marque de l’opticien'], ['Chiffonnettes', 'En microfibre, pour nettoyer sans rayer'], ['Pochettes', 'Pour protéger vos lunettes partout']],
    de: [['Etuis', 'Hart und weich, mit dem Logo des Optikers'], ['Putztücher', 'Aus Mikrofaser, reinigen ohne Kratzer'], ['Hüllen', 'Damit Ihre Brille überall geschützt ist']],
  },
};
