import type { ButtonHTMLAttributes, ReactNode } from 'react';
import type { ThemeMode } from '../../types/game';

type ButtonVariant = 'primary' | 'secondary' | 'outline';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  theme: ThemeMode;
  variant?: ButtonVariant;
  children: ReactNode;
}

export function Button({
  theme,
  variant = 'primary',
  className = '',
  type = 'button',
  ...props
}: ButtonProps) {
  const isDark = theme === 'dark';

  const stylesByVariant: Record<ButtonVariant, string> = {
    primary: isDark
      ? 'bg-[#F4F4F0] text-[#0F0F0E] hover:bg-[#E2E2DC] active:bg-[#D4D4CE] focus-visible:ring-[#F4F4F0] focus-visible:ring-offset-[#181816]'
      : 'bg-[#141413] text-white hover:bg-[#2B2B28] active:bg-[#000000] focus-visible:ring-[#141413]',
    secondary: isDark
      ? 'bg-[#22221F] text-[#F4F4F0] border border-[#30302B] hover:bg-[#2A2A26] focus-visible:ring-[#F4F4F0] focus-visible:ring-offset-[#181816]'
      : 'bg-[#F8F8F6] text-[#141413] border border-[#EAEAE4] hover:bg-[#EFEFEA] focus-visible:ring-[#141413]',
    outline: isDark
      ? 'bg-[#181816] text-[#F4F4F0] border border-[#F4F4F0] hover:bg-[#242421] active:bg-[#2E2E2A] focus-visible:ring-[#F4F4F0] focus-visible:ring-offset-[#181816]'
      : 'bg-white text-[#141413] border border-[#141413] hover:bg-[#F4F4F0] active:bg-[#EAEAE4] focus-visible:ring-[#141413]',
  };

  return (
    <button
      type={type}
      className={`rounded-2xl font-medium tracking-tight transition-colors duration-200 cursor-pointer flex items-center justify-center gap-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed ${stylesByVariant[variant]} ${className}`}
      {...props}
    />
  );
}
