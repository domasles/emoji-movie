import { cloneElement, isValidElement } from 'react';
import type { MouseEvent, ReactElement, ReactNode } from 'react';
import type { ThemeMode } from '../../types/game';

interface ModalOverlayProps {
  isOpen: boolean;
  theme: ThemeMode;
  onClose?: () => void;
  backdropOpacityClass?: string;
  zIndexClass?: string;
  children: ReactNode;
}

export function ModalOverlay({
  isOpen,
  theme,
  onClose,
  backdropOpacityClass,
  zIndexClass = 'z-50',
  children,
}: ModalOverlayProps) {
  const isDark = theme === 'dark';
  const defaultBackdrop = isDark ? 'bg-[#0F0F0E]/90' : 'bg-[#F4F4F0]/90';

  const content = isValidElement<{ onClick?: (e: MouseEvent) => void }>(children)
    ? cloneElement(children as ReactElement<{ onClick?: (e: MouseEvent) => void }>, {
        onClick: (e: MouseEvent) => {
          e.stopPropagation();
          children.props.onClick?.(e);
        },
      })
    : children;

  return (
    <div
      aria-hidden={!isOpen}
      onClick={onClose}
      className={`fixed inset-0 ${zIndexClass} flex items-center justify-center p-4 sm:p-8 transition-opacity duration-300 ease-out ${
        backdropOpacityClass ?? defaultBackdrop
      } ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
    >
      {content}
    </div>
  );
}
