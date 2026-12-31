import { LOCALE_LABELS } from '../config/translations';
import type { AppTranslations, LocaleCode, ThemeMode } from '../types/game';

interface GameHeaderProps {
  title: string;
  currentIndex: number;
  total: number;
  theme: ThemeMode;
  t: AppTranslations;
  locale: LocaleCode;
  locales: string[];
  onChangeLocale: (nextLocale: LocaleCode) => void;
  onToggleTheme: () => void;
}

export function GameHeader({
  title,
  currentIndex,
  total,
  theme,
  t,
  locale,
  locales,
  onChangeLocale,
  onToggleTheme,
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
        <span
          className={`font-mono text-xs sm:text-sm tabular-nums ${
            isDark ? 'text-[#8E8E87]' : 'text-[#73736E]'
          }`}
        >
          {String(currentIndex + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
        </span>

        {locales.length > 1 && (
          <div className="relative inline-flex items-center">
            <select
              aria-label="Language"
              value={locale}
              onChange={(e) => onChangeLocale(e.target.value)}
              className={`appearance-none rounded-full border pl-3 pr-7 py-1 font-mono text-xs font-medium leading-normal transition-colors duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 ${
                isDark
                  ? 'bg-[#181816] border-[#2C2C28] text-[#F4F4F0] hover:bg-[#22221F] focus-visible:ring-[#F4F4F0]'
                  : 'bg-white border-[#E2E2DC] text-[#141413] hover:bg-[#EAEAE4] focus-visible:ring-[#141413]'
              }`}
            >
              {locales.map((code) => (
                <option
                  key={code}
                  value={code}
                  className={isDark ? 'bg-[#181816] text-[#F4F4F0]' : 'bg-white text-[#141413]'}
                >
                  {LOCALE_LABELS[code] ?? code.toUpperCase()}
                </option>
              ))}
            </select>
            <svg
              aria-hidden="true"
              viewBox="0 0 12 12"
              fill="none"
              className={`pointer-events-none absolute right-2.5 h-3 w-3 ${
                isDark ? 'text-[#8E8E87]' : 'text-[#73736E]'
              }`}
            >
              <path
                d="M2.5 4.5L6 8L9.5 4.5"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
        )}

        <button
          type="button"
          role="switch"
          aria-checked={isDark}
          aria-label={t.toggleThemeAriaLabel}
          onClick={onToggleTheme}
          className={`inline-flex items-center gap-2 rounded-full border px-2.5 py-1 text-xs font-medium transition-colors duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 ${
            isDark
              ? 'bg-[#181816] border-[#2C2C28] text-[#F4F4F0] hover:bg-[#22221F] focus-visible:ring-[#F4F4F0]'
              : 'bg-white border-[#E2E2DC] text-[#141413] hover:bg-[#EAEAE4] focus-visible:ring-[#141413]'
          }`}
        >
          <span>{isDark ? t.themeDarkLabel : t.themeLightLabel}</span>
          <span
            aria-hidden="true"
            className={`relative inline-flex h-4 w-7 items-center rounded-full transition-colors duration-200 ${
              isDark ? 'bg-[#3A3A35]' : 'bg-[#D6D6CE]'
            }`}
          >
            <span
              className={`inline-block h-3 w-3 rounded-full transition-transform duration-200 ${
                isDark
                  ? 'translate-x-3.5 bg-[#F4F4F0]'
                  : 'translate-x-0.5 bg-[#141413]'
              }`}
            />
          </span>
        </button>
      </div>
    </header>
  );
}
