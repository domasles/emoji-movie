import { LOCALE_LABELS } from '../config/translations';
import type { AppTranslations, LocaleCode, ThemeMode } from '../types/game';

interface SettingsOverlayProps {
  isOpen: boolean;
  theme: ThemeMode;
  t: AppTranslations;
  locale: LocaleCode;
  locales: string[];
  onChangeLocale: (nextLocale: LocaleCode) => void;
  onToggleTheme: () => void;
  onClose: () => void;
}

export function SettingsOverlay({
  isOpen,
  theme,
  t,
  locale,
  locales,
  onChangeLocale,
  onToggleTheme,
  onClose,
}: SettingsOverlayProps) {
  const isDark = theme === 'dark';

  return (
    <div
      aria-hidden={!isOpen}
      onClick={onClose}
      className={`fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8 transition-opacity duration-300 ease-out ${
        isDark ? 'bg-[#0F0F0E]/90' : 'bg-[#F4F4F0]/90'
      } ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={t.settingsTitle}
        onClick={(e) => e.stopPropagation()}
        className={`w-full max-w-md rounded-2xl border p-6 sm:p-8 flex flex-col gap-6 transition-colors duration-300 ${
          isDark
            ? 'bg-[#181816] border-[#2C2C28] text-[#F4F4F0]'
            : 'bg-white border-[#E2E2DC] text-[#141413]'
        }`}
      >
        <div className="flex items-center justify-between">
          <h2 className="text-xl sm:text-2xl font-bold tracking-tight">
            {t.settingsTitle}
          </h2>
        </div>

        <div className="flex flex-col gap-4">
          {/* Language selector */}
          {locales.length > 1 && (
            <div className="flex items-center justify-between gap-4">
              <label
                htmlFor="settings-language"
                className={`text-sm font-medium ${
                  isDark ? 'text-[#D4D4CE]' : 'text-[#2B2B28]'
                }`}
              >
                {t.languageLabel}
              </label>

              <div className="relative inline-flex items-center">
                <select
                  id="settings-language"
                  value={locale}
                  onChange={(e) => onChangeLocale(e.target.value)}
                  className={`appearance-none rounded-xl border pl-3.5 pr-8 py-2 font-mono text-xs sm:text-sm font-medium transition-colors duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 ${
                    isDark
                      ? 'bg-[#22221F] border-[#30302B] text-[#F4F4F0] hover:bg-[#2A2A26] focus-visible:ring-[#F4F4F0]'
                      : 'bg-[#F8F8F6] border-[#EAEAE4] text-[#141413] hover:bg-[#EFEFEA] focus-visible:ring-[#141413]'
                  }`}
                >
                  {locales.map((code) => (
                    <option
                      key={code}
                      value={code}
                      className={
                        isDark
                          ? 'bg-[#181816] text-[#F4F4F0]'
                          : 'bg-white text-[#141413]'
                      }
                    >
                      {LOCALE_LABELS[code] ?? code.toUpperCase()}
                    </option>
                  ))}
                </select>
                <svg
                  aria-hidden="true"
                  viewBox="0 0 12 12"
                  fill="none"
                  className={`pointer-events-none absolute right-2.5 h-3.5 w-3.5 ${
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
            </div>
          )}

          {/* Theme toggle */}
          <div className="flex items-center justify-between gap-4">
            <span
              className={`text-sm font-medium ${
                isDark ? 'text-[#D4D4CE]' : 'text-[#2B2B28]'
              }`}
            >
              {t.themeLabel}
            </span>

            <button
              type="button"
              role="switch"
              aria-checked={isDark}
              aria-label={t.toggleThemeAriaLabel}
              onClick={onToggleTheme}
              className={`inline-flex items-center gap-2.5 rounded-xl border px-3.5 py-2 text-xs sm:text-sm font-medium transition-colors duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 ${
                isDark
                  ? 'bg-[#22221F] border-[#30302B] text-[#F4F4F0] hover:bg-[#2A2A26] focus-visible:ring-[#F4F4F0]'
                  : 'bg-[#F8F8F6] border-[#EAEAE4] text-[#141413] hover:bg-[#EFEFEA] focus-visible:ring-[#141413]'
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
        </div>

        <button
          type="button"
          onClick={onClose}
          className={`w-full min-h-[48px] rounded-xl px-6 font-medium text-sm sm:text-base tracking-tight transition-colors duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 ${
            isDark
              ? 'bg-[#F4F4F0] text-[#0F0F0E] hover:bg-[#E2E2DC] active:bg-[#D4D4CE] focus-visible:ring-[#F4F4F0] focus-visible:ring-offset-[#181816]'
              : 'bg-[#141413] text-white hover:bg-[#2B2B28] active:bg-[#000000] focus-visible:ring-[#141413]'
          }`}
        >
          {t.closeButton}
        </button>
      </div>
    </div>
  );
}
