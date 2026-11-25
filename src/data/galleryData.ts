export type GalleryCategory = 'all' | 'stadiums' | 'legends';

export interface GalleryPhoto {
  id: string;
  src: string;
  alt: string;
  category: Exclude<GalleryCategory, 'all'>;
  title: { en: string; es: string };
  caption: { en: string; es: string };
  date: { en: string; es: string };
  location: { en: string; es: string };
  copyright?: string;
}

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: 'miami-open',
    src: '/images/miamiopen.jpg',
    alt: 'Miami Open Stadium Court at Hard Rock Stadium',
    category: 'stadiums',
    title: {
      en: 'Miami Open Center Court',
      es: 'Cancha Central del Miami Open'
    },
    caption: {
      en: 'Hard court geometry and tournament atmosphere inside Hard Rock Stadium during ATP/WTA 1000 play.',
      es: 'Geometría de cancha dura y atmósfera de torneo en el Hard Rock Stadium durante el Masters 1000.'
    },
    date: { en: 'March 2026', es: 'Marzo 2026' },
    location: { en: 'Miami, Florida · Hard Rock Stadium', es: 'Miami, Florida · Hard Rock Stadium' },
    copyright: '© Gabriel Vasquez'
  },
  {
    id: 'caja-magica',
    src: '/images/caja-magica.jpeg',
    alt: 'Caja Mágica Clay Court Arena in Madrid',
    category: 'stadiums',
    title: {
      en: 'La Caja Mágica — Madrid Open',
      es: 'La Caja Mágica — Mutua Madrid Open'
    },
    caption: {
      en: 'High-altitude European red clay inside Manolo Santana Stadium, where ball speed and bounce height reward heavy topspin.',
      es: 'Polvo de ladrillo europeo en altura dentro del Estadio Manolo Santana, donde el bote premia el topspin pesado.'
    },
    date: { en: 'May 2025', es: 'Mayo 2025' },
    location: { en: 'Madrid, Spain · Caja Mágica', es: 'Madrid, España · Caja Mágica' },
    copyright: 'Archive Reference'
  },
  {
    id: 'big-four-laver-cup',
    src: '/images/big4.jpeg',
    alt: 'The Big Four — Roger Federer, Rafael Nadal, Novak Djokovic, and Andy Murray',
    category: 'legends',
    title: {
      en: 'The Big Four Together',
      es: 'El Big Four Reunido'
    },
    caption: {
      en: 'Four contrasting biomechanical blueprints—Federer, Nadal, Djokovic, and Murray—who redefined modern baseline athleticism.',
      es: 'Cuatro modelos biomecánicos distintos —Federer, Nadal, Djokovic y Murray— que redefinieron el atletismo moderno.'
    },
    date: { en: 'September 2022', es: 'Septiembre 2022' },
    location: { en: 'London, UK · The O2 Arena', es: 'Londres, Reino Unido · The O2 Arena' },
    copyright: 'Editorial Reference'
  },
  {
    id: 'laver-cup-practice',
    src: '/images/big-four-laver-cup-2022-preview-practice.jpg',
    alt: 'Big Four Practice Session on Black Indoor Hard Court',
    category: 'legends',
    title: {
      en: 'Laver Cup Practice Session',
      es: 'Sesión de Práctica — Laver Cup'
    },
    caption: {
      en: 'Courtside preparation on the iconic black indoor court, highlighting footwork readiness and split-step timing.',
      es: 'Preparación en la icónica cancha negra bajo techo, destacando la precisión del split-step y la preparación táctica.'
    },
    date: { en: 'September 2022', es: 'Septiembre 2022' },
    location: { en: 'London, UK · The O2 Arena', es: 'Londres, Reino Unido · The O2 Arena' },
    copyright: 'Editorial Reference'
  }
];
