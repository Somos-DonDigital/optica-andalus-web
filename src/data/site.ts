/**
 * Datos de Óptica Andalus.
 * Fuente: tarjeta de visita y pieza «Directorio» de las aplicaciones de marca (DonDigital, 2026).
 */
export const site = {
  nombre: 'Óptica Andalus',
  titular: 'Rafael Mesa Lara',
  dominio: 'opticaandalus.com',
  direccion: { linea: 'C/ Pío XII, 13', cp: '11160', localidad: 'Barbate', provincia: 'Cádiz' },
  // WhatsApp de la óptica (móvil de la tienda; pendiente de confirmar con Almudena)
  whatsapp: 'https://wa.me/34665637688',
  telefonos: [
    { texto: '956 43 29 01', href: 'tel:+34956432901' },
    { texto: '665 63 76 88', href: 'tel:+34665637688' },
  ],
  email: 'contacto@opticaandalus.com',
  /** Sistema de citas propio (DonDigital). */
  citas: 'https://citas.opticaandalus.com',
  // Dirección que recibe el formulario de contacto (POST). Vacía mientras la web esté en GitHub Pages:
  // entonces el formulario abre el correo del visitante con el mensaje ya escrito.
  formulario: '',
  rutas: {
    google: 'https://www.google.com/maps/search/?api=1&query=%C3%93ptica+Andalus,+C%2F+P%C3%ADo+XII+13,+11160+Barbate,+C%C3%A1diz',
    apple: 'https://maps.apple.com/?q=%C3%93ptica+Andalus&address=C%2F+P%C3%ADo+XII+13,+11160+Barbate,+C%C3%A1diz',
  },
  sanitario: { nica: '27.641', clasificacion: 'E3 Ópticas', fecha: '17-09-2007' },
  equipo: [
    { nombre: 'Almudena Mesa Mateo', cargo: 'direccion', detalle: 'Col. 13.004', color: 'oceano' },
    { nombre: 'Rafael Mesa Lara', cargo: 'gerente', color: 'esmeralda' },
    { nombre: 'Nuria Domínguez Notario', cargo: 'auxiliar', color: 'avellana' },
    { nombre: 'Alba Farid Souza', cargo: 'atencion', color: 'cristalino' },
  ],
} as const;

/** Los seis colores de la identidad (los colores del iris). */
export const PALETA = {
  cristalino: '#C7D6E5',
  oceano: '#124057',
  aguamarina: '#BFCFBD',
  esmeralda: '#334D3D',
  arena: '#BAAB96',
  avellana: '#4F4036',
} as const;
