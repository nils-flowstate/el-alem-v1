import abstract1 from '@assets/stock_images/abstract_expressioni_19832c89.jpg';
import abstract2 from '@assets/stock_images/abstract_expressioni_9ac349ad.jpg';
import light1 from '@assets/stock_images/modern_light_art_ins_72a15c29.jpg';
import light2 from '@assets/stock_images/modern_light_art_ins_d85ef478.jpg';
import portrait from '@assets/stock_images/artistic_portrait_of_92fda991.jpg';
import gallery from '@assets/stock_images/minimalist_art_galle_87a1f5b7.jpg';

export type Category = 'painting' | 'light' | 'text' | 'catalog';

export interface Artwork {
  id: string;
  title: string;
  category: Category;
  year: string;
  technique: string;
  dimensions?: string;
  image: string;
  price?: string;
  seriesId?: string;
  description?: string;
  isVisible: boolean;
}

export interface Series {
  id: string;
  title: string;
  category: Category;
  year: string;
  technique: string;
  count: number;
  image: string; // Cover image
  description: string;
  isVisible: boolean;
}

export interface Publication {
  id: string;
  title: string;
  type: 'text' | 'catalog';
  cover: string;
  pdfUrl?: string; // Mock URL
  year: string;
  isVisible: boolean;
}

export const SERIES: Series[] = [
  {
    id: 's1',
    title: 'Silent Echoes',
    category: 'painting',
    year: '2024',
    technique: 'Öl auf Leinwand',
    count: 8,
    image: abstract1,
    description: 'Eine Untersuchung der Stille in einer lauten Welt.',
    isVisible: true,
  },
  {
    id: 's2',
    title: 'Neon Dreams',
    category: 'light',
    year: '2025',
    technique: 'Neon & Acrylglas',
    count: 5,
    image: light1,
    description: 'Licht als Materie, Raum als Leinwand.',
    isVisible: true,
  }
];

export const ARTWORKS: Artwork[] = [
  {
    id: 'w1',
    title: 'Composition No. 5',
    category: 'painting',
    year: '2024',
    technique: 'Öl auf Leinwand',
    dimensions: '120x100 cm',
    image: abstract1,
    seriesId: 's1',
    price: '4.200 €',
    isVisible: true,
  },
  {
    id: 'w2',
    title: 'Composition No. 8',
    category: 'painting',
    year: '2024',
    technique: 'Öl auf Leinwand',
    dimensions: '100x100 cm',
    image: abstract2,
    seriesId: 's1',
    price: '3.800 €',
    isVisible: true,
  },
  {
    id: 'w3',
    title: 'Lumen I',
    category: 'light',
    year: '2025',
    technique: 'Neon Röhre',
    dimensions: '200x50 cm',
    image: light1,
    seriesId: 's2',
    price: 'Auf Anfrage',
    isVisible: true,
  },
  {
    id: 'w4',
    title: 'Lumen II',
    category: 'light',
    year: '2025',
    technique: 'Neon & Spiegel',
    dimensions: '150x150 cm',
    image: light2,
    seriesId: 's2',
    price: 'Auf Anfrage',
    isVisible: true,
  },
  {
    id: 'w5',
    title: 'Untitled Grey',
    category: 'painting',
    year: '2023',
    technique: 'Mischtechnik',
    dimensions: '80x80 cm',
    image: gallery, // Placeholder
    seriesId: undefined,
    price: '1.500 €',
    isVisible: true,
  }
];

export const PUBLICATIONS: Publication[] = [
  {
    id: 'p1',
    title: 'Gedanken zur Farbe',
    type: 'text',
    cover: abstract2, // Reuse for mock
    year: '2023',
    isVisible: true,
  },
  {
    id: 'p2',
    title: 'Ausstellungskatalog 2024',
    type: 'catalog',
    cover: gallery,
    year: '2024',
    isVisible: true,
  }
];

export const ARTIST_INFO = {
  name: 'Erol / El-Âlem',
  image: portrait,
  bio: 'Erol / El-Âlem erforscht die Grenzen zwischen klassischer Malerei und moderner Lichtkunst. Seine Werke sind Einladungen zum Dialog – mit dem Raum, dem Licht und dem Betrachter selbst.',
  poem: `In der Stille liegt die Kraft,
die Farbe formt die Welt.
Was wir sehen, ist nur ein Hauch,
von dem, was uns erhält.`
};
