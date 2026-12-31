import type { ThemeMode } from '../../types/game';
import { Button } from '../ui/Button';
import { SurfaceCard } from '../ui/SurfaceCard';

interface GameOverlayProps {
  title: string;
  subheadline: string;
  buttonText: string;
  isVisible: boolean;
  theme: ThemeMode;
  onAction: () => void;
}

export function GameOverlay({
  title,
  subheadline,
  buttonText,
  isVisible,
  theme,
  onAction,
}: GameOverlayProps) {
  const isDark = theme === 'dark';

  return (
    <SurfaceCard
      theme={theme}
      className={`col-start-1 row-start-1 w-full max-w-lg p-8 sm:p-10 flex flex-col items-center text-center gap-6 transition-opacity duration-300 ease-out ${
        isVisible ? 'opacity-100' : 'opacity-0 pointer-events-none'
      }`}
    >
      <div className="flex flex-col gap-2">
        <h2
          className={`text-3xl sm:text-4xl font-bold tracking-tight text-balance ${
            isDark ? 'text-[#F4F4F0]' : 'text-[#141413]'
          }`}
        >
          {title}
        </h2>
        <p
          className={`text-sm sm:text-base text-balance ${
            isDark ? 'text-[#8E8E87]' : 'text-[#73736E]'
          }`}
        >
          {subheadline}
        </p>
      </div>

      <Button
        theme={theme}
        variant="primary"
        onClick={onAction}
        className="w-full sm:w-auto min-w-[200px] min-h-[56px] px-8 text-base"
      >
        {buttonText}
      </Button>
    </SurfaceCard>
  );
}
