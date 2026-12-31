import type { MouseEvent, ReactNode } from 'react';
import type { ThemeMode } from '../../types/game';

interface SurfaceCardProps {
  children: ReactNode;
  theme: ThemeMode;
  variant?: 'card' | 'inset';
  className?: string;
  onClick?: (e: MouseEvent<HTMLDivElement>) => void;
}

export function SurfaceCard({
  children,
  theme,
  variant = 'card',
  className = '',
  onClick,
}: SurfaceCardProps) {
  const isDark = theme === 'dark';

  const variantClasses =
    variant === 'inset'
      ? isDark
        ? 'bg-[#22221F] border-[#30302B]'
        : 'bg-[#F8F8F6] border-[#EAEAE4]'
      : isDark
        ? 'bg-[#181816] border-[#2C2C28]'
        : 'bg-white border-[#E2E2DC]';

  return (
    <div
      onClick={onClick}
      className={`rounded-2xl border transition-colors duration-300 ${variantClasses} ${className}`}
    >
      {children}
    </div>
  );
}
