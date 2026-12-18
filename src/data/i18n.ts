/**
 * Idiomas y rutas (mismo sistema que la web del Puerto Deportivo de Benalmádena).
 *  - Español sin prefijo; inglés, francés y alemán bajo /en/, /fr/ y /de/.
 *  - Todas las páginas existen en los cuatro idiomas: el selector lleva a la misma página.
 *  - AvisoIdioma sugiere cambiar si el idioma del navegador no coincide con el de la página.
 */
import { url } from '../lib/url';

export type Idioma = 'es' | 'en' | 'fr' | 'de';
export type Pagina = 'inicio' | 'nosotros' | 'contacto' | 'productos' | `servicio:${string}`;

const B = (id: string, cuerpo: string) =>
  `<svg viewBox="0 0 30 30" aria-hidden="true"><clipPath id="b${id}"><circle cx="15" cy="15" r="15"/></clipPath><g clip-path="url(#b${id})">${cuerpo}</g></svg>`;

export const IDIOMAS: Record<Idioma, { nombre: string; corto: string; og: string; prefijo: string; bandera: string }> = {
  es: { nombre: 'Español', corto: 'ES', og: 'es_ES', prefijo: '', bandera: B('es', '<rect width="30" height="30" fill="#AA151B"/><rect y="7.5" width="30" height="15" fill="#F1BF00"/>') },
  en: { nombre: 'English', corto: 'EN', og: 'en_GB', prefijo: 'en/', bandera: B('en', '<rect width="30" height="30" fill="#012169"/><path d="M0 0l30 30M30 0L0 30" stroke="#fff" stroke-width="6"/><path d="M0 0l30 30M30 0L0 30" stroke="#C8102E" stroke-width="2.4"/><path d="M15 0v30M0 15h30" stroke="#fff" stroke-width="10"/><path d="M15 0v30M0 15h30" stroke="#C8102E" stroke-width="6"/>') },
  fr: { nombre: 'Français', corto: 'FR', og: 'fr_FR', prefijo: 'fr/', bandera: B('fr', '<rect width="10" height="30" fill="#002395"/><rect x="10" width="10" height="30" fill="#fff"/><rect x="20" width="10" height="30" fill="#ED2939"/>') },
  de: { nombre: 'Deutsch', corto: 'DE', og: 'de_DE', prefijo: 'de/', bandera: B('de', '<rect width="30" height="10" fill="#000"/><rect y="10" width="30" height="10" fill="#DD0000"/><rect y="20" width="30" height="10" fill="#FFCE00"/>') },
};
export const CODIGOS = Object.keys(IDIOMAS) as Idioma[];

/** Segmentos de ruta traducidos. */
const SEG: Record<Idioma, { nosotros: string; contacto: string; servicios: string; productos: string }> = {
  es: { nosotros: 'nosotros', contacto: 'contacto', servicios: 'servicios', productos: 'productos' },
  en: { nosotros: 'about-us', contacto: 'contact', servicios: 'services', productos: 'products' },
  fr: { nosotros: 'qui-sommes-nous', contacto: 'contact', servicios: 'services', productos: 'produits' },
  de: { nosotros: 'ueber-uns', contacto: 'kontakt', servicios: 'leistungen', productos: 'produkte' },
};

/** Slug de cada servicio en cada idioma. */
export const SLUGS: Record<string, Record<Idioma, string>> = {
  'examen-visual': { es: 'examen-visual', en: 'eye-test', fr: 'examen-de-la-vue', de: 'sehtest' },
  'lentes-contacto': { es: 'adaptacion-lentes-de-contacto', en: 'contact-lens-fitting', fr: 'adaptation-lentilles', de: 'kontaktlinsenanpassung' },
  tonometria: { es: 'tonometria', en: 'tonometry', fr: 'tonometrie', de: 'tonometrie' },
  biomicroscopia: { es: 'biomicroscopia', en: 'slit-lamp-examination', fr: 'biomicroscopie', de: 'spaltlampenuntersuchung' },
  retinografia: { es: 'retinografia', en: 'retinography', fr: 'retinographie', de: 'netzhautfotografie' },
  'carnet-conducir': { es: 'revision-carnet-de-conducir', en: 'driving-licence-eye-test', fr: 'examen-vue-permis-de-conduire', de: 'sehtest-fuehrerschein' },
};

/** Ruta relativa (sin base) de una página en un idioma. */
export function ruta(p: Pagina, i: Idioma): string {
  const pre = IDIOMAS[i].prefijo;
  if (p === 'inicio') return pre;
  if (p === 'nosotros') return `${pre}${SEG[i].nosotros}/`;
  if (p === 'contacto') return `${pre}${SEG[i].contacto}/`;
  if (p === 'productos') return `${pre}${SEG[i].productos}/`;
  const id = p.slice('servicio:'.length);
  return `${pre}${SEG[i].servicios}/${SLUGS[id][i]}/`;
}
/** Enlace completo (con base) de una página. */
export const enlace = (p: Pagina, i: Idioma) => url(ruta(p, i));
/** Enlaces de la misma página en los cuatro idiomas. */
export const alternativas = (p: Pagina) => Object.fromEntries(CODIGOS.map((c) => [c, enlace(p, c)])) as Record<Idioma, string>;

/** Aviso de idioma, escrito en el idioma del visitante. `nombres[x]`: el idioma x dicho en ese idioma. */
export const AVISO: Record<Idioma, { titulo: string; texto: (pagina: string, propio: string) => string; boton: string; cerrar: string; nombres: Record<Idioma, string> }> = {
  es: { titulo: 'Seleccionar idioma preferido', texto: (p, n) => `Estás navegando en <b>${p}</b>. ¿Preferirías ver la web en <b>${n}</b>?`, boton: 'Cambiar a español', cerrar: 'Cerrar', nombres: { es: 'español', en: 'inglés', fr: 'francés', de: 'alemán' } },
  en: { titulo: 'Select your preferred language', texto: (p, n) => `You are browsing in <b>${p}</b>. Would you prefer to see the site in <b>${n}</b>?`, boton: 'Switch to English', cerrar: 'Close', nombres: { es: 'Spanish', en: 'English', fr: 'French', de: 'German' } },
  fr: { titulo: 'Choisissez votre langue', texto: (p, n) => `Vous naviguez en <b>${p}</b>. Préférez-vous voir le site en <b>${n}</b> ?`, boton: 'Passer en français', cerrar: 'Fermer', nombres: { es: 'espagnol', en: 'anglais', fr: 'français', de: 'allemand' } },
  de: { titulo: 'Bevorzugte Sprache wählen', texto: (p, n) => `Sie sehen die Website auf <b>${p}</b>. Möchten Sie sie lieber auf <b>${n}</b> sehen?`, boton: 'Auf Deutsch wechseln', cerrar: 'Schließen', nombres: { es: 'Spanisch', en: 'Englisch', fr: 'Französisch', de: 'Deutsch' } },
};

/** Textos comunes de la interfaz. */
export const UI = {
  es: {
    saltar: 'Saltar al contenido', inicio: 'Inicio', servicios: 'Servicios', productos: 'Productos', nosotros: 'Nosotros', contacto: 'Contacto', enBarbate: 'en Barbate', preguntas: 'Preguntas frecuentes',
    pideCita: 'Pide tu cita', citaOnline: 'Cita online', abrirMenu: 'Abrir menú', cerrarMenu: 'Cerrar menú', menu: 'Menú',
    llamanos: 'o llámanos al', migas: 'Migas de pan', comoLlegar: 'Cómo llegar', verServicio: 'Ver servicio',
    otrosServicios: 'Otros servicios', horarioCitas: 'Horario de citas',
    // Horario de citas tal y como está en citas.opticaandalus.com (franjas de 30 min)
    horario: [['Lunes a jueves', '11:00–13:00 y 18:00–19:30'], ['Viernes', '11:00–13:00'], ['Sábados y domingos', 'Sin citas']],
    sanitario: (n: string, c: string, f: string) => `Establecimiento sanitario autorizado · N.I.C.A. ${n} · Clasificación ${c} · Autorización ${f}`,
    titular: 'Titular', diseno: 'Diseño y desarrollo', telefono: 'Teléfono', correo: 'Correo', direccion: 'Dirección',
    cargos: { direccion: 'Directora técnica · Óptica-optometrista', gerente: 'Gerente', auxiliar: 'Auxiliar de óptica', atencion: 'Atención al cliente' },
  },
  en: {
    saltar: 'Skip to content', inicio: 'Home', servicios: 'Services', productos: 'Products', nosotros: 'About us', contacto: 'Contact', enBarbate: 'in Barbate', preguntas: 'Frequently asked questions',
    pideCita: 'Book an appointment', citaOnline: 'Book online', abrirMenu: 'Open menu', cerrarMenu: 'Close menu', menu: 'Menu',
    llamanos: 'or call us on', migas: 'Breadcrumb', comoLlegar: 'Directions', verServicio: 'View service',
    otrosServicios: 'Other services', horarioCitas: 'Appointment hours',
    horario: [['Monday to Thursday', '11:00–13:00 and 18:00–19:30'], ['Friday', '11:00–13:00'], ['Saturday and Sunday', 'No appointments']],
    sanitario: (n: string, c: string, f: string) => `Authorised healthcare establishment · N.I.C.A. ${n} · Category ${c} · Authorised ${f}`,
    titular: 'Owner', diseno: 'Design and development', telefono: 'Phone', correo: 'Email', direccion: 'Address',
    cargos: { direccion: 'Technical director · Optometrist', gerente: 'Manager', auxiliar: 'Optical assistant', atencion: 'Customer service' },
  },
  fr: {
    saltar: 'Aller au contenu', inicio: 'Accueil', servicios: 'Services', productos: 'Produits', nosotros: 'Qui sommes-nous', contacto: 'Contact', enBarbate: 'à Barbate', preguntas: 'Questions fréquentes',
    pideCita: 'Prendre rendez-vous', citaOnline: 'Rendez-vous en ligne', abrirMenu: 'Ouvrir le menu', cerrarMenu: 'Fermer le menu', menu: 'Menu',
    llamanos: 'ou appelez-nous au', migas: 'Fil d’Ariane', comoLlegar: 'Itinéraire', verServicio: 'Voir le service',
    otrosServicios: 'Autres services', horarioCitas: 'Horaires des rendez-vous',
    horario: [['Du lundi au jeudi', '11:00–13:00 et 18:00–19:30'], ['Vendredi', '11:00–13:00'], ['Samedi et dimanche', 'Pas de rendez-vous']],
    sanitario: (n: string, c: string, f: string) => `Établissement de santé agréé · N.I.C.A. ${n} · Catégorie ${c} · Agrément ${f}`,
    titular: 'Titulaire', diseno: 'Conception et développement', telefono: 'Téléphone', correo: 'E-mail', direccion: 'Adresse',
    cargos: { direccion: 'Directrice technique · Opticienne-optométriste', gerente: 'Gérant', auxiliar: 'Assistante en optique', atencion: 'Accueil clientèle' },
  },
  de: {
    saltar: 'Zum Inhalt springen', inicio: 'Start', servicios: 'Leistungen', productos: 'Produkte', nosotros: 'Über uns', contacto: 'Kontakt', enBarbate: 'in Barbate', preguntas: 'Häufige Fragen',
    pideCita: 'Termin vereinbaren', citaOnline: 'Online-Termin', abrirMenu: 'Menü öffnen', cerrarMenu: 'Menü schließen', menu: 'Menü',
    llamanos: 'oder rufen Sie uns an:', migas: 'Brotkrümelnavigation', comoLlegar: 'Route', verServicio: 'Mehr erfahren',
    otrosServicios: 'Weitere Leistungen', horarioCitas: 'Terminzeiten',
    horario: [['Montag bis Donnerstag', '11:00–13:00 und 18:00–19:30'], ['Freitag', '11:00–13:00'], ['Samstag und Sonntag', 'Keine Termine']],
    sanitario: (n: string, c: string, f: string) => `Zugelassene Gesundheitseinrichtung · N.I.C.A. ${n} · Kategorie ${c} · Zulassung ${f}`,
    titular: 'Inhaber', diseno: 'Design und Entwicklung', telefono: 'Telefon', correo: 'E-Mail', direccion: 'Adresse',
    cargos: { direccion: 'Technische Leitung · Augenoptikerin und Optometristin', gerente: 'Geschäftsführer', auxiliar: 'Optikassistentin', atencion: 'Kundenservice' },
  },
} as const;
export type TextosUI = (typeof UI)[Idioma];
