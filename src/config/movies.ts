import type { LocaleCode, MovieItem } from '../types/game';

export const MOVIES: MovieItem[] = [
  {
    id: '1',
    title: {
      en: 'Lilyhammer',
      lt: 'Lilehameris',
    },
    emojis: '💸 🤌 🗽 ➡️ 🇳🇴 ❄️',
    imageUrl: 'images/movies/lilyhammer.jpg',
    year: 2012,
    hint: {
      en: 'Trading big-town tough-guy habits for a quiet Norwegian city.',
      lt: 'Iš sudėtingo didmiesčio pasaulio į ramų Norvegijos miestelį.',
    },
  },
  {
    id: '2',
    title: {
      en: 'Catch Me If You Can',
      lt: 'Pagauk, jei gali',
    },
    emojis: '💰 🧾 ✈️ 👮‍♂️ 🎭 ⚖️',
    imageUrl: 'images/movies/catch-me-if-you-can.jpg',
    year: 2002,
    hint: {
      en: 'A sharp-dressed con artist stays one step ahead of a relentless federal agent.',
      lt: 'Gudrus apsimetėlis visada žingsniu priekyje atkaklaus agento.',
    },
  },
  {
    id: '3',
    title: {
      en: 'Coco',
      lt: 'Koko',
    },
    emojis: '🎸 💀 🌼',
    imageUrl: 'images/movies/coco.jpg',
    year: 2017,
    hint: {
      en: "A family ban on music doesn't stop a young musician.",
      lt: 'Šeimos draudimas muzikai nesustabdo jauno muzikanto.',
    },
  },
  {
    id: '4',
    title: {
      en: 'Die Hard',
      lt: 'Kietas riešutėlis',
    },
    emojis: '🏢 🔫 🎄 💥 🦶',
    imageUrl: 'images/movies/die-hard.jpg',
    year: 1988,
    hint: {
      en: 'A high-rise office holiday party turns into a hostage drama.',
      lt: 'Šventinis vakarėlis dangoraižyje virsta įkaitų drama.',
    },
  },
  {
    id: '5',
    title: {
      en: 'Fight Club',
      lt: 'Kovos klubas',
    },
    emojis: '🧼 🥊 🤫',
    imageUrl: 'images/movies/fight-club.jpg',
    year: 1999,
    hint: {
      en: 'Rule number one: you do not talk about it.',
      lt: 'Pirmoji taisyklė: apie tai negalima šnekėti.',
    },
  },
  {
    id: '6',
    title: {
      en: 'Ratatouille',
      lt: 'La troškinys',
    },
    emojis: '🐀 👨‍🍳 🍲',
    imageUrl: 'images/movies/ratatouille.jpg',
    year: 2007,
    hint: {
      en: 'An unlikely Paris kitchen partnership fulfills their cooking dream.',
      lt: 'Netikėtas duetas Paryžiaus virtuvėje įgyvendina svajonę gaminti.',
    },
  },
  {
    id: '7',
    title: {
      en: 'School of Rock',
      lt: 'Roko mokykla',
    },
    emojis: '🏫 🎸 🤘',
    imageUrl: 'images/movies/school-of-rock.jpg',
    year: 2003,
    hint: {
      en: 'A fake substitute teacher turns a prep-school class into a loud rock band.',
      lt: 'Netikras pavaduojantis mokytojas paverčia klasę triukšminga roko grupe.',
    },
  },
  {
    id: '8',
    title: {
      en: 'Toy Story',
      lt: 'Žaislų istorija',
    },
    emojis: '🤠 🚀 🛸 🧸 🦖',
    imageUrl: 'images/movies/toy-story.jpg',
    year: 1995,
    hint: {
      en: 'Rivalry between a classic favorite and a flashy new arrival when nobody is looking.',
      lt: 'Seno numylėtinio ir naujoko konkurencija, kai kambaryje nieko nėra.',
    },
  },
  {
    id: '9',
    title: {
      en: 'Bruce Almighty',
      lt: 'Briusas Visagalis',
    },
    emojis: '📺 🎥 ✝️ 🙏 ☁️ ⚡',
    imageUrl: 'images/movies/bruce-almighty.jpg',
    year: 2003,
    hint: {
      en: 'A frustrated TV reporter gets handed unlimited power for a week.',
      lt: 'Nusivylęs televizijos žurnalistas savaitei gauna neribotų galių.',
    },
  },
  {
    id: '10',
    title: {
      en: 'Indiana Jones',
      lt: 'Indiana Džounsas',
    },
    emojis: '🤠 🧥 🐍 🏛️ 💎',
    imageUrl: 'images/movies/indiana-jones.jpg',
    year: 1981,
    hint: {
      en: 'Famous for a bullwhip, a fedora, treasure hunting, and a deep fear of snakes.',
      lt: 'Žinomas dėl botago, skrybėlės, lobių medžioklių ir didelės baimės gyvatėms.',
    },
  },
  {
    id: '11',
    title: {
      en: 'Jumanji: Welcome to the Jungle',
      lt: 'Džiumandži: sveiki atvykę į džiungles',
    },
    emojis: '🎮 💪 🗺️ 🥋 💃 🍰',
    imageUrl: 'images/movies/jumanji.jpg',
    year: 2017,
    hint: {
      en: 'Teens get pulled inside an old console and have to play by its rules.',
      lt: 'Paauglius į vidų įtraukia senas žaidimas, kuriame jis diktuoja taisykles.',
    },
  },
  {
    id: '12',
    title: {
      en: 'Home Alone',
      lt: 'Vienas namuose',
    },
    emojis: '🏠 🎄 👦 🪜 🪤 ❄️',
    imageUrl: 'images/movies/home-alone.jpg',
    year: 1990,
    hint: {
      en: 'A big family heads out for the holidays, but forgets a smart kid behind.',
      lt: 'Didelė šeima išvyksta šventėms, bet namuose palieka gudrų vaiką.',
    },
  },
  {
    id: '13',
    title: {
      en: 'The Fast and the Furious',
      lt: 'Greiti ir įsiutę',
    },
    emojis: '🚗 🏁 💨 🚨 🔫',
    imageUrl: 'images/movies/fast-and-furious.jpg',
    year: 2001,
    hint: {
      en: 'A cop goes undercover in an illegal street-racing crew.',
      lt: 'Policininkas slapta įsilieja į nelegalių gatvės lenktynių chebrą.',
    },
  },
  {
    id: '14',
    title: {
      en: 'The Road to El Dorado',
      lt: 'Kelias į Eldoradą',
    },
    emojis: '🗺️ 🐎 🪙 🏛️ 🌴',
    imageUrl: 'images/movies/road-to-el-dorado.jpg',
    year: 2000,
    hint: {
      en: 'Two scheming pals chase a golden legend with a map and a very expressive horse.',
      lt: 'Du sukčiai su žemėlapiu ir išraiškingu žirgu ieško auksinės legendos.',
    },
  },
  {
    id: '15',
    title: {
      en: 'Hugo',
      lt: 'Hugo',
    },
    emojis: '🕰️ ⚙️ 🚂 🎬 🗝️ 🎞️',
    imageUrl: 'images/movies/hugo.jpg',
    year: 2011,
    hint: {
      en: 'A boy living behind the clocks of a busy train station uncovers early cinema magic.',
      lt: 'Berniukas, gyvenantis už geležinkelio stoties laikrodžių, atranda kino ištakas.',
    },
  },
  {
    id: '16',
    title: {
      en: 'Madagascar 3',
      lt: 'Madagaskaras 3',
    },
    emojis: '🦁 🦓 🦛 🦒 🎪',
    imageUrl: 'images/movies/madagascar-3.jpg',
    year: 2012,
    hint: {
      en: 'Zoo escapees try to make it home by joining a traveling big-top show.',
      lt: 'Bėgliai iš zoologijos sodo bando grįžti namo per keliaujantį cirką.',
    },
  },
  {
    id: '17',
    title: {
      en: 'Mission: Impossible - The Final Reckoning',
      lt: 'Neįmanoma misija. Galutinis atpildas',
    },
    emojis: '🗝️ 🤖 🌊 🤿 ✈️ ☢️',
    imageUrl: 'images/movies/mission-impossible.jpg',
    year: 2025,
    hint: {
      en: 'Tragic losses, extreme stunts underwater and in the sky while stopping a rogue AI.',
      lt: 'Netektys, ekstremalūs triukai po vandeniu ir danguje bandant sustabdyti išprotėjusį DI.',
    },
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

export function getLocalizedHint(
  hints: Record<LocaleCode, string> | undefined,
  locale: LocaleCode,
  fallbackLocale: LocaleCode = 'en'
): string | undefined {
  if (!hints) return undefined;
  return (
    hints[locale] ??
    hints[fallbackLocale] ??
    Object.values(hints)[0]
  );
}
