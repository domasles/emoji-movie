import type { ThemeMode } from '../../types/game';

interface GameHeaderProps {
  title: string;
  currentIndex: number;
  total: number;
  theme: ThemeMode;
}

export function GameHeader({
  title,
  currentIndex,
  total,
  theme,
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

      <span
        className={`font-mono text-xs sm:text-sm tabular-nums shrink-0 ${
          isDark ? 'text-[#8E8E87]' : 'text-[#73736E]'
        }`}
      >
        {String(currentIndex + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
      </span>
    </header>
  );
}
