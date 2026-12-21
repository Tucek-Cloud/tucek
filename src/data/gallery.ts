import type { ImageMetadata } from 'astro';
import motorDetail from '../assets/placeholder/motor-detail.jpg';
import mechanikDetail from '../assets/placeholder/portrait-pracovnik.jpg';
import vykupProdej from '../assets/placeholder/Vykup-Prodej.jpg';
import geometrie from '../assets/placeholder/geometrie-auto.jpg';
import svUpravy from '../assets/placeholder/SV-Upravy.jpg';
import pdr1 from '../assets/placeholder/PDR1.jpg';
import pdr2 from '../assets/placeholder/PDR2.jpg';
import servisniKnizka from '../assets/placeholder/Zápis do ERWIN a servisní knížky.jpg';
import predOpravou from '../assets/placeholder/neporavene-auto.jpg';
import poOprave from '../assets/placeholder/opravene-auto.jpg';
import rozbiteAuto from '../assets/placeholder/rozbite-auto.jpg';
import cipovani from '../assets/placeholder/čipovani-auta.jpg';
import vymenaOleje from '../assets/placeholder/vymena-oleje.jpg';
import dilna from '../assets/placeholder/dílna-V2.jpg';
import galerie1 from '../assets/placeholder/Galerie1.jpg';
import galerie2 from '../assets/placeholder/Galerie2.jpg';
import galerie3 from '../assets/placeholder/Galerie3.jpg';
import galerie4 from '../assets/placeholder/Galerie4.jpg';
import wc from '../assets/placeholder/wc.jpg';

/**
 * TODO: nahradit reálnými fotkami klienta (vložit do src/assets/gallery/ a upravit importy).
 * Placeholdery: Unsplash (Unsplash License).
 */
export interface GalleryItem {
  src: ImageMetadata;
  alt: string;
  aspectRatio?: number;
}

export const gallery: GalleryItem[] = [
  { src: dilna, alt: 'Prostorná dílna se zvedáky' },
  { src: galerie2, alt: 'Audi na zvedáku v dílně' },
  { src: wc, alt: 'Čisté sociální zařízení pro zákazníky', aspectRatio: 3 / 4 },
  { src: galerie1, alt: 'Rozebraný rozvod motoru zespodu vozu' },
  { src: galerie3, alt: 'Brzdový kotouč a červený třmen po sundání kola' },
  { src: galerie4, alt: 'Pohled zespodu na motor a převodovku' },
  { src: mechanikDetail, alt: 'Mechanik při práci v motorovém prostoru', aspectRatio: 3 / 4 },
  { src: motorDetail, alt: 'Detail motorového prostoru' },
  { src: vykupProdej, alt: 'Černé Porsche v dílně', aspectRatio: 4 / 3 },
  { src: geometrie, alt: 'Automobil při měření geometrie náprav', aspectRatio: 4 / 3 },
  { src: svUpravy, alt: 'Vozidlo připojené k přístroji pro výměnu oleje v převodovce', aspectRatio: 3 / 4 },
  { src: pdr1, alt: 'Promáčklá karoserie před opravou metodou PDR', aspectRatio: 3 / 4 },
  { src: pdr2, alt: 'Karoserie po opravě metodou PDR', aspectRatio: 3 / 4 },
  { src: servisniKnizka, alt: 'Servisní knížka a klíč od vozidla', aspectRatio: 4 / 3 },
  { src: predOpravou, alt: 'Vozidlo před opravou karoserie', aspectRatio: 4 / 3 },
  { src: poOprave, alt: 'Vozidlo po opravě karoserie', aspectRatio: 4 / 3 },
  { src: rozbiteAuto, alt: 'Poškozené vozidlo', aspectRatio: 4 / 3 },
  { src: cipovani, alt: 'Vozidlo při úpravě softwaru', aspectRatio: 4 / 3 },
  { src: vymenaOleje, alt: 'Brzdový kotouč a nádoba při servisu vozidla', aspectRatio: 3 / 4 },
];
