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
      en: 'View of center court inside Hard Rock Stadium during the Miami Open.',
      es: 'Vista de la cancha central en el Hard Rock Stadium durante el Miami Open.'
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
      en: 'Red clay at altitude inside Manolo Santana Stadium, where the ball flies faster and bounces higher.',
      es: 'Polvo de ladrillo en altura en el Estadio Manolo Santana, donde la pelota viaja más rápido y pica más alto.'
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
      en: 'Federer, Nadal, Djokovic, and Murray together—four very different styles that shaped modern tennis.',
      es: 'Federer, Nadal, Djokovic y Murray juntos: cuatro estilos muy distintos que marcaron el tenis moderno.'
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
      en: 'Warming up on the black indoor court in London ahead of the 2022 Laver Cup.',
      es: 'Calentando en la cancha negra bajo techo en Londres antes de la Laver Cup 2022.'
    },
    date: { en: 'September 2022', es: 'Septiembre 2022' },
    location: { en: 'London, UK · The O2 Arena', es: 'Londres, Reino Unido · The O2 Arena' },
    copyright: 'Editorial Reference'
  }
];
