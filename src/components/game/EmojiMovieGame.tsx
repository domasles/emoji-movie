import { useEffect, useState } from 'react';
import type { AppSettings, LocaleCode, MovieItem, ThemeMode } from '../../types/game';
import { getLocalizedHint, getLocalizedMovieTitle } from '../../config/movies';
import { getAvailableLocales, getTranslations } from '../../config/translations';
import { Button } from '../ui/Button';
import { ModalOverlay } from '../ui/ModalOverlay';
import { SurfaceCard } from '../ui/SurfaceCard';
import { GameHeader } from './GameHeader';
import { MovieCard } from './MovieCard';
import { PromptCard } from './PromptCard';
import { ActionButton } from './ActionButton';
import { GameOverlay } from '../overlays/GameStatusOverlay';
import { SettingsOverlay } from '../overlays/SettingsOverlay';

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
  const [isHintOpen, setIsHintOpen] = useState(false);

  const locales = getAvailableLocales();
  const translations = getTranslations(locale, settings.fallbackLocale);

  useEffect(() => {
    document.documentElement.lang = locale;
    document.title = translations.gameTitle;
  }, [locale, translations.gameTitle]);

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
          {translations.emptyItemsMessage}
        </p>
      </main>
    );
  }

  const currentIndex = Math.floor(stage / 2);
  const isRevealed = stage % 2 === 1;
  const isLastItem = currentIndex === items.length - 1;
  const currentItem = items[currentIndex];
  const currentTitle = getLocalizedMovieTitle(
    currentItem.title,
    locale,
    settings.fallbackLocale
  );
  const currentHint = getLocalizedHint(
    currentItem.hint,
    locale,
    settings.fallbackLocale
  );
  const isOverlayOpen = phase !== 'playing';

  const handleStart = () => {
    setIsHintOpen(false);
    setStage(0);
    setPhase('playing');
  };

  const handleAction = () => {
    setIsHintOpen(false);
    if (stage < totalStages - 1) {
      setStage((prev) => prev + 1);
    } else {
      setPhase('ended');
    }
  };

  const handleRestart = () => {
    setIsHintOpen(false);
    setStage(0);
    setPhase('start');
  };

  return (
    <main className="relative min-h-screen w-full flex items-center justify-center p-4 sm:p-8 lg:p-10">
      <Button
        theme={theme}
        variant="secondary"
        onClick={() => setIsSettingsOpen(true)}
        aria-label={translations.settingsTitle}
        className="fixed top-4 right-4 sm:top-6 sm:right-6 z-40 rounded-full px-3.5 py-2 text-xs sm:text-sm"
      >
        <span>{translations.settingsButton}</span>
      </Button>

      <div className="w-full max-w-2xl lg:max-w-4xl flex flex-col gap-3 sm:gap-4">
        <GameHeader
          title={translations.gameTitle}
          currentIndex={currentIndex}
          total={items.length}
          theme={theme}
          translations={translations}
          hasHint={Boolean(currentHint)}
          onOpenHint={() => setIsHintOpen(true)}
        />

        <MovieCard
          key={currentItem.id}
          imageUrl={currentItem.imageUrl}
          title={currentTitle}
          isRevealed={isRevealed}
          theme={theme}
        />

        <SurfaceCard
          theme={theme}
          className="w-full p-2.5 sm:p-3 flex flex-col sm:flex-row gap-2.5 sm:gap-3 items-stretch"
        >
          <PromptCard
            emojis={currentItem.emojis}
            title={currentTitle}
            year={currentItem.year}
            isRevealed={isRevealed}
            theme={theme}
          />
          <ActionButton
            isRevealed={isRevealed}
            isLastItem={isLastItem}
            theme={theme}
            translations={translations}
            onClick={handleAction}
          />
        </SurfaceCard>
      </div>

      {/* Single solid backdrop that stays opaque between Start and End screens */}
      <div
        aria-hidden={!isOverlayOpen}
        className={`fixed inset-0 z-30 grid place-items-center p-4 sm:p-8 transition-all duration-300 ease-out ${
          isDark ? 'bg-[#0F0F0E]' : 'bg-[#F4F4F0]'
        } ${isOverlayOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
      >
        <GameOverlay
          title={translations.startScreen.title}
          subheadline={translations.startScreen.subheadline}
          buttonText={translations.startScreen.buttonText}
          isVisible={phase === 'start'}
          theme={theme}
          onAction={handleStart}
        />

        <GameOverlay
          title={translations.endScreen.title}
          subheadline={translations.endScreen.subheadline}
          buttonText={translations.endScreen.buttonText}
          isVisible={phase === 'ended'}
          theme={theme}
          onAction={handleRestart}
        />
      </div>

      <ModalOverlay
        isOpen={isHintOpen && Boolean(currentHint)}
        theme={theme}
        onClose={() => setIsHintOpen(false)}
      >
        <SurfaceCard
          theme={theme}
          className={`w-full max-w-md p-6 sm:p-8 flex flex-col gap-5 ${
            isDark ? 'text-[#F4F4F0]' : 'text-[#141413]'
          }`}
        >
          <h2 className="text-xl sm:text-2xl font-bold tracking-tight">
            {translations.hintTitle}
          </h2>
          <p
            className={`text-sm sm:text-base leading-relaxed ${
              isDark ? 'text-[#D4D4CE]' : 'text-[#2B2B28]'
            }`}
          >
            {currentHint}
          </p>
          <Button
            theme={theme}
            variant="primary"
            onClick={() => setIsHintOpen(false)}
            className="w-full min-h-[48px] px-6 text-sm sm:text-base"
          >
            {translations.closeButton}
          </Button>
        </SurfaceCard>
      </ModalOverlay>

      <SettingsOverlay
        isOpen={isSettingsOpen}
        theme={theme}
        translations={translations}
        locale={locale}
        locales={locales}
        onChangeLocale={setLocale}
        onToggleTheme={handleToggleTheme}
        onClose={() => setIsSettingsOpen(false)}
      />
    </main>
  );
}
