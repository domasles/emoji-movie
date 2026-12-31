import type { ThemeMode } from '../types/game';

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
    <div
      aria-hidden={!isVisible}
      className={`col-start-1 row-start-1 w-full max-w-lg rounded-2xl border p-8 sm:p-10 flex flex-col items-center text-center gap-6 transition-all duration-300 ease-out ${
        isDark
          ? 'bg-[#181816] border-[#2C2C28]'
          : 'bg-white border-[#E2E2DC]'
      } ${isVisible ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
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

      <button
        type="button"
        onClick={onAction}
        className={`w-full sm:w-auto min-w-[200px] min-h-[56px] rounded-xl px-8 font-medium text-base tracking-tight transition-colors duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 ${
          isDark
            ? 'bg-[#F4F4F0] text-[#0F0F0E] hover:bg-[#E2E2DC] active:bg-[#D4D4CE] focus-visible:ring-[#F4F4F0] focus-visible:ring-offset-[#181816]'
            : 'bg-[#141413] text-white hover:bg-[#2B2B28] active:bg-[#000000] focus-visible:ring-[#141413]'
        }`}
      >
        {buttonText}
      </button>
    </div>
  );
}
