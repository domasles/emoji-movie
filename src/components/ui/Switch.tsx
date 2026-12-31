import type { ThemeMode } from '../../types/game';

interface SwitchProps {
  id?: string;
  checked: boolean;
  onChange: () => void;
  theme: ThemeMode;
  ariaLabel?: string;
  label?: string;
  className?: string;
}

export function Switch({
  id,
  checked,
  onChange,
  theme,
  ariaLabel,
  label,
  className = '',
}: SwitchProps) {
  const isDark = theme === 'dark';

  return (
    <button
      id={id}
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={ariaLabel}
      onClick={onChange}
      className={`inline-flex items-center gap-2.5 rounded-xl border px-3.5 py-2 text-xs sm:text-sm font-medium transition-colors duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 ${
        isDark
          ? 'bg-[#22221F] border-[#30302B] text-[#F4F4F0] hover:bg-[#2A2A26] focus-visible:ring-[#F4F4F0]'
          : 'bg-[#F8F8F6] border-[#EAEAE4] text-[#141413] hover:bg-[#EFEFEA] focus-visible:ring-[#141413]'
      } ${className}`}
    >
      {label && <span>{label}</span>}
      <span
        aria-hidden="true"
        className={`relative inline-flex h-4 w-7 items-center rounded-full transition-colors duration-200 ${
          isDark ? 'bg-[#3A3A35]' : 'bg-[#D6D6CE]'
        }`}
      >
        <span
          className={`inline-block h-3 w-3 rounded-full transition-transform duration-200 ${
            checked
              ? isDark
                ? 'translate-x-3.5 bg-[#F4F4F0]'
                : 'translate-x-3.5 bg-[#141413]'
              : isDark
                ? 'translate-x-0.5 bg-[#F4F4F0]'
                : 'translate-x-0.5 bg-[#141413]'
          }`}
        />
      </span>
    </button>
  );
}
