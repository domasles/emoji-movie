import type { AppTranslations, ThemeMode } from '../types/game';

interface ActionButtonProps {
  isRevealed: boolean;
  isLastItem: boolean;
  theme: ThemeMode;
  t: AppTranslations;
  onClick: () => void;
}

export function ActionButton({
  isRevealed,
  isLastItem,
  theme,
  t,
  onClick,
}: ActionButtonProps) {
  const isDark = theme === 'dark';

  const buttonStyles = isRevealed
    ? isDark
      ? 'bg-[#F4F4F0] text-[#0F0F0E] hover:bg-[#E2E2DC] active:bg-[#D4D4CE] focus-visible:ring-[#F4F4F0] focus-visible:ring-offset-[#181816]'
      : 'bg-[#141413] text-white hover:bg-[#2B2B28] active:bg-[#000000] focus-visible:ring-[#141413] focus-visible:ring-offset-2'
    : isDark
      ? 'bg-[#181816] text-[#F4F4F0] border border-[#F4F4F0] hover:bg-[#242421] active:bg-[#2E2E2A] focus-visible:ring-[#F4F4F0] focus-visible:ring-offset-[#181816]'
      : 'bg-white text-[#141413] border border-[#141413] hover:bg-[#F4F4F0] active:bg-[#EAEAE4] focus-visible:ring-[#141413] focus-visible:ring-offset-2';

  return (
    <button
      type="button"
      onClick={onClick}
      className={`sm:w-44 lg:w-48 min-h-[60px] shrink-0 rounded-xl px-6 font-medium text-sm sm:text-base tracking-tight transition-colors duration-200 cursor-pointer flex items-center justify-center gap-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 ${buttonStyles}`}
    >
      {!isRevealed ? (
        <span>{t.revealButton}</span>
      ) : isLastItem ? (
        <span>{t.restartButton}</span>
      ) : (
        <>
          <span>{t.nextButton}</span>
          <span aria-hidden="true">→</span>
        </>
      )}
    </button>
  );
}
