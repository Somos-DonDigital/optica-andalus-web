/**
 * Logotipo de Óptica Andalus en SVG (trazados extraídos del vector de las aplicaciones de marca).
 *  - iso: el símbolo «ó–a» (las gafas)
 *  - horizontal: símbolo + «óptica andalus» en una línea (rótulo)
 *  - apilado: símbolo + «óptica / andalus» en dos líneas (mostrador, tarjeta)
 * Se pintan con currentColor para usarlos sobre cualquier color de la paleta.
 */
import iso from './iso.svg?raw';
import horizontal from './logo.svg?raw';
import apilado from './apilado.svg?raw';

const limpia = (s: string) => {
  const vb = s.match(/viewBox="([^"]+)"/)![1];
  const d = s.match(/ d="([^"]+)"/)![1];
  return { vb, d };
};
export const MARCA = { iso: limpia(iso), horizontal: limpia(horizontal), apilado: limpia(apilado) };
export type VarianteMarca = keyof typeof MARCA;
