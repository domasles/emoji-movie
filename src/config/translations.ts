import type { AppTranslations, LocaleCode } from '../types/game';

export const LOCALE_LABELS: Record<string, string> = {
  en: 'EN',
  lt: 'LT',
};

export const TRANSLATIONS: Record<string, AppTranslations> = {
  en: {
    gameTitle: 'Emoji Movie Guess',
    revealButton: 'Reveal',
    nextButton: 'Next',
    restartButton: 'Finish',
    hintButton: 'Hint',
    hintTitle: 'Hint',
    settingsButton: 'Settings',
    settingsTitle: 'Settings',
    languageLabel: 'Language',
    themeLabel: 'Appearance',
    closeButton: 'Done',
    toggleThemeAriaLabel: 'Toggle dark mode',
    themeLightLabel: 'Light',
    themeDarkLabel: 'Dark',
    emptyItemsMessage: 'Add items in src/config/movies.ts to start.',
    startScreen: {
      title: 'Emoji Movie Guess',
      subheadline: 'Can you name the movie from just a few emojis?',
      buttonText: "Let's play!",
    },
    endScreen: {
      title: 'Well Played!',
      subheadline: 'Did you like it?',
      buttonText: 'Play Again',
    },
  },
  lt: {
    gameTitle: 'Emojių filmų spėlionės',
    revealButton: 'Atskleisti',
    nextButton: 'Kitas filmas!',
    restartButton: 'Baigti',
    hintButton: 'Užuomina',
    hintTitle: 'Užuomina',
    settingsButton: 'Nustatymai',
    settingsTitle: 'Nustatymai',
    languageLabel: 'Kalba',
    themeLabel: 'Išvaizda',
    closeButton: 'Gerai',
    toggleThemeAriaLabel: 'Perjungti tamsųjį režimą',
    themeLightLabel: 'Šviesus',
    themeDarkLabel: 'Tamsus',
    emptyItemsMessage: 'Jei nori žaisti, pridėk savo filmus faile src/config/movies.ts.',
    startScreen: {
      title: 'Atspėk filmą iš emojių',
      subheadline: 'Ar atspėsi filmą vos iš kelių emojių?',
      buttonText: 'Žaiskim!',
    },
    endScreen: {
      title: 'Šauniai sužaista!',
      subheadline: 'Ar patiko?',
      buttonText: 'Žaisti iš naujo',
    },
  },
};

export function getAvailableLocales(): string[] {
  return Object.keys(TRANSLATIONS);
}

export function getTranslations(
  locale: LocaleCode,
  fallbackLocale: LocaleCode = 'en'
): AppTranslations {
  const base = TRANSLATIONS[fallbackLocale] ?? Object.values(TRANSLATIONS)[0];
  const current = TRANSLATIONS[locale];

  if (!current) {
    return base;
  }

  return {
    ...base,
    ...current,
    startScreen: {
      ...base.startScreen,
      ...current.startScreen,
    },
    endScreen: {
      ...base.endScreen,
      ...current.endScreen,
    },
  };
}
