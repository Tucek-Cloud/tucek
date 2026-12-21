import type { ImageMetadata } from 'astro';
import brzdy from '../assets/placeholder/brzdy.jpg';
import motorDetail from '../assets/placeholder/motor-detail.jpg';
import mechanikDetail from '../assets/placeholder/portrait-pracovnik.png';
import zvedak from '../assets/placeholder/zvedak.jpg';
import kotouc from '../assets/placeholder/kotouc.jpg';
import vykupProdej from '../assets/placeholder/Vykup-Prodej.png';
import motor from '../assets/placeholder/motor.jpg';
import pneuSklad from '../assets/placeholder/pneu-sklad.jpg';
import brzdyDetail from '../assets/placeholder/brzdy-detail.jpg';
import geometrie from '../assets/placeholder/geometrie-auto.png';
import svUpravy from '../assets/placeholder/SV-Upravy.png';
import pdr1 from '../assets/placeholder/PDR1.png';
import pdr2 from '../assets/placeholder/PDR2.png';
import servisniKnizka from '../assets/placeholder/Zápis do ERWIN a servisní knížky.png';
import predOpravou from '../assets/placeholder/neporavene-auto.png';
import poOprave from '../assets/placeholder/opravene-auto.png';
import rozbiteAuto from '../assets/placeholder/rozbite-auto.png';
import cipovani from '../assets/placeholder/čipovani-auta.png';
import vymenaOleje from '../assets/placeholder/vymena-oleje.png';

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
  { src: brzdy, alt: 'Detail brzdového třmenu a kotouče' },
  { src: mechanikDetail, alt: 'Mechanik při práci v motorovém prostoru', aspectRatio: 3 / 4 },
  { src: motorDetail, alt: 'Detail motorového prostoru' },
  { src: zvedak, alt: 'Mechanik pod vozem na zvedáku' },
  { src: kotouc, alt: 'Brzdový kotouč po sundání kola' },
  { src: vykupProdej, alt: 'Černé Porsche v dílně', aspectRatio: 4 / 3 },
  { src: motor, alt: 'Motor osobního automobilu' },
  { src: pneuSklad, alt: 'Pneumatiky připravené k přezutí' },
  { src: brzdyDetail, alt: 'Sportovní brzdový kotouč' },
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
