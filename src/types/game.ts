export type ThemeMode = 'light' | 'dark';
export type LocaleCode = string;

export interface MovieItem {
  id: string;
  title: Record<LocaleCode, string>;
  emojis: string;
  imageUrl: string;
  year?: number;
}

export interface OverlayScreenConfig {
  title: string;
  subheadline: string;
  buttonText: string;
}

export interface AppTranslations {
  gameTitle: string;
  revealButton: string;
  nextButton: string;
  restartButton: string;
  settingsButton: string;
  settingsTitle: string;
  languageLabel: string;
  themeLabel: string;
  closeButton: string;
  toggleThemeAriaLabel: string;
  themeLightLabel: string;
  themeDarkLabel: string;
  emptyItemsMessage: string;
  startScreen: OverlayScreenConfig;
  endScreen: OverlayScreenConfig;
}

export interface AppSettings {
  locale: LocaleCode;
  fallbackLocale: LocaleCode;
  defaultTheme: ThemeMode;
}
