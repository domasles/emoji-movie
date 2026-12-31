import type { AppTranslations, ThemeMode } from '../../types/game';
import { Button } from '../ui/Button';

interface GameHeaderProps {
  title: string;
  currentIndex: number;
  total: number;
  theme: ThemeMode;
  translations: AppTranslations;
  hasHint: boolean;
  onOpenHint: () => void;
}

export function GameHeader({
  title,
  currentIndex,
  total,
  theme,
  translations: translations,
  hasHint,
  onOpenHint,
}: GameHeaderProps) {
  const isDark = theme === 'dark';

  return (
    <header className="flex items-center justify-between px-1 pb-1 gap-3">
      <h1
        className={`text-sm sm:text-base font-semibold tracking-tight truncate ${
          isDark ? 'text-[#F4F4F0]' : 'text-[#141413]'
        }`}
      >
        {title}
      </h1>

      <div className="flex items-center gap-2 sm:gap-3 shrink-0">
        {hasHint && (
          <Button
            theme={theme}
            variant="secondary"
            onClick={onOpenHint}
            className="rounded-full px-3 py-1 text-xs"
          >
            {translations.hintButton}
          </Button>
        )}

        <span
          className={`font-mono text-xs sm:text-sm tabular-nums ${
            isDark ? 'text-[#8E8E87]' : 'text-[#73736E]'
          }`}
        >
          {String(currentIndex + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
        </span>
      </div>
    </header>
  );
}
