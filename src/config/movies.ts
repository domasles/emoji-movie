import type { LocaleCode, MovieItem } from '../types/game';

export const MOVIES: MovieItem[] = [
  {
    id: '1',
    title: {
      en: 'Titanic',
      lt: 'Titanikas',
    },
    emojis: '🚢 🧊 💔',
    imageUrl: 'https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=1200&q=80',
    year: 1997,
  },
  {
    id: '2',
    title: {
      en: 'The Lion King',
      lt: 'Liūtas karalius',
    },
    emojis: '🦁 👑 🌅',
    imageUrl: 'https://images.unsplash.com/photo-1546182990-dffeafbe841d?auto=format&fit=crop&w=1200&q=80',
    year: 1994,
  },
  {
    id: '3',
    title: {
      en: 'Jurassic Park',
      lt: 'Juros periodo parkas',
    },
    emojis: '🦖 🌴 🚙',
    imageUrl: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=1200&q=80',
    year: 1993,
  },
  {
    id: '4',
    title: {
      en: 'Everything Everywhere All at Once',
      lt: 'Viskas iškart ir visur',
    },
    emojis: '🥯 👀 🥢',
    imageUrl: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1200&q=80',
    year: 2022,
  },
];

export function getLocalizedMovieTitle(
  titles: Record<LocaleCode, string>,
  locale: LocaleCode,
  fallbackLocale: LocaleCode = 'en'
): string {
  return (
    titles[locale] ??
    titles[fallbackLocale] ??
    Object.values(titles)[0] ??
    ''
  );
}
