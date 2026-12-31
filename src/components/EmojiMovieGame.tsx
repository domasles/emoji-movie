import { useEffect, useState } from 'react';
import type { AppSettings, LocaleCode, MovieItem, ThemeMode } from '../types/game';
import { getAvailableLocales, getTranslations } from '../config/translations';
import { GameHeader } from './GameHeader';
import { MovieCard } from './MovieCard';
import { PromptCard } from './PromptCard';
import { ActionButton } from './ActionButton';
import { GameOverlay } from './GameOverlay';
import { SettingsOverlay } from './SettingsOverlay';

type GamePhase = 'start' | 'playing' | 'ended';

interface EmojiMovieGameProps {
  items: MovieItem[];
  settings: AppSettings;
}

export function EmojiMovieGame({ items, settings }: EmojiMovieGameProps) {
  const totalStages = items.length * 2;
  const [phase, setPhase] = useState<GamePhase>('start');
  const [stage, setStage] = useState(0);
  const [theme, setTheme] = useState<ThemeMode>(settings.defaultTheme);
  const [locale, setLocale] = useState<LocaleCode>(settings.locale);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);

  const locales = getAvailableLocales();
  const t = getTranslations(locale, settings.fallbackLocale);

  useEffect(() => {
    document.documentElement.lang = locale;
    document.title = t.gameTitle;
  }, [locale, t.gameTitle]);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.documentElement.style.colorScheme = theme;

    document.body.className =
      theme === 'dark'
        ? 'bg-[#0F0F0E] text-[#F4F4F0] antialiased selection:bg-[#F4F4F0] selection:text-[#0F0F0E] transition-colors duration-300'
        : 'bg-[#F4F4F0] text-[#141413] antialiased selection:bg-[#141413] selection:text-white transition-colors duration-300';
  }, [theme]);

  const handleToggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const isDark = theme === 'dark';

  if (items.length === 0) {
    return (
      <main className="min-h-screen flex items-center justify-center p-6">
        <p className={`text-sm ${isDark ? 'text-[#8E8E87]' : 'text-[#73736E]'}`}>
          {t.emptyItemsMessage}
        </p>
      </main>
    );
  }

  const currentIndex = Math.floor(stage / 2);
  const isRevealed = stage % 2 === 1;
  const isLastItem = currentIndex === items.length - 1;
  const currentItem = items[currentIndex];
  const isOverlayOpen = phase !== 'playing';

  const handleStart = () => {
    setStage(0);
    setPhase('playing');
  };

  const handleAction = () => {
    if (stage < totalStages - 1) {
      setStage((prev) => prev + 1);
    } else {
      setPhase('ended');
    }
  };

  const handleRestart = () => {
    setStage(0);
    setPhase('start');
  };

  return (
    <main className="relative min-h-screen w-full flex items-center justify-center p-4 sm:p-8 lg:p-10">
      {/* Persistent top-right settings button */}
      <button
        type="button"
        onClick={() => setIsSettingsOpen(true)}
        aria-label={t.settingsTitle}
        className={`fixed top-4 right-4 sm:top-6 sm:right-6 z-40 inline-flex items-center gap-2 rounded-full border px-3.5 py-2 text-xs sm:text-sm font-medium transition-colors duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 ${
          isDark
            ? 'bg-[#181816] border-[#2C2C28] text-[#F4F4F0] hover:bg-[#22221F] focus-visible:ring-[#F4F4F0]'
            : 'bg-white border-[#E2E2DC] text-[#141413] hover:bg-[#EAEAE4] focus-visible:ring-[#141413]'
        }`}
      >
        <span>{t.settingsButton}</span>
      </button>

      <div className="w-full max-w-2xl lg:max-w-4xl flex flex-col gap-3 sm:gap-4">
        <GameHeader
          title={t.gameTitle}
          currentIndex={currentIndex}
          total={items.length}
          theme={theme}
        />

        <MovieCard
          key={currentItem.id}
          imageUrl={currentItem.imageUrl}
          title={currentItem.title}
          isRevealed={isRevealed}
          theme={theme}
        />

        <section
          className={`w-full rounded-2xl border p-2.5 sm:p-3 flex flex-col sm:flex-row gap-2.5 sm:gap-3 items-stretch transition-colors duration-300 ${
            isDark
              ? 'bg-[#181816] border-[#2C2C28]'
              : 'bg-white border-[#E2E2DC]'
          }`}
        >
          <PromptCard
            emojis={currentItem.emojis}
            title={currentItem.title}
            year={currentItem.year}
            isRevealed={isRevealed}
            theme={theme}
          />
          <ActionButton
            isRevealed={isRevealed}
            isLastItem={isLastItem}
            theme={theme}
            t={t}
            onClick={handleAction}
          />
        </section>
      </div>

      {/* Single solid backdrop that stays opaque between Start and End screens */}
      <div
        aria-hidden={!isOverlayOpen}
        className={`fixed inset-0 z-30 grid place-items-center p-4 sm:p-8 transition-all duration-300 ease-out ${
          isDark ? 'bg-[#0F0F0E]' : 'bg-[#F4F4F0]'
        } ${isOverlayOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
      >
        <GameOverlay
          title={t.startScreen.title}
          subheadline={t.startScreen.subheadline}
          buttonText={t.startScreen.buttonText}
          isVisible={phase === 'start'}
          theme={theme}
          onAction={handleStart}
        />

        <GameOverlay
          title={t.endScreen.title}
          subheadline={t.endScreen.subheadline}
          buttonText={t.endScreen.buttonText}
          isVisible={phase === 'ended'}
          theme={theme}
          onAction={handleRestart}
        />
      </div>

      {/* Settings modal */}
      <SettingsOverlay
        isOpen={isSettingsOpen}
        theme={theme}
        t={t}
        locale={locale}
        locales={locales}
        onChangeLocale={setLocale}
        onToggleTheme={handleToggleTheme}
        onClose={() => setIsSettingsOpen(false)}
      />
    </main>
  );
}
