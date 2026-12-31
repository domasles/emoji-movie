import type { AppTranslations, ThemeMode } from '../../types/game';
import { Button } from '../ui/Button';

interface ActionButtonProps {
  isRevealed: boolean;
  isLastItem: boolean;
  theme: ThemeMode;
  translations: AppTranslations;
  onClick: () => void;
}

export function ActionButton({
  isRevealed,
  isLastItem,
  theme,
  translations: translations,
  onClick,
}: ActionButtonProps) {
  return (
    <Button
      theme={theme}
      variant={isRevealed ? 'primary' : 'outline'}
      onClick={onClick}
      className="sm:w-44 lg:w-48 min-h-[60px] shrink-0 px-6 text-sm sm:text-base"
    >
      {!isRevealed ? (
        <span>{translations.revealButton}</span>
      ) : isLastItem ? (
        <span>{translations.restartButton}</span>
      ) : (
        <>
          <span>{translations.nextButton}</span>
          <span aria-hidden="true">→</span>
        </>
      )}
    </Button>
  );
}
