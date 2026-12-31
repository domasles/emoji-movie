import { LOCALE_LABELS } from '../../config/translations';
import type { AppTranslations, LocaleCode, ThemeMode } from '../../types/game';
import { Button } from '../ui/Button';
import { ModalOverlay } from '../ui/ModalOverlay';
import { Select } from '../ui/Select';
import { SurfaceCard } from '../ui/SurfaceCard';
import { Switch } from '../ui/Switch';

interface SettingsOverlayProps {
  isOpen: boolean;
  theme: ThemeMode;
  translations: AppTranslations;
  locale: LocaleCode;
  locales: string[];
  onChangeLocale: (nextLocale: LocaleCode) => void;
  onToggleTheme: () => void;
  onClose: () => void;
}

export function SettingsOverlay({
  isOpen,
  theme,
  translations: translations,
  locale,
  locales,
  onChangeLocale,
  onToggleTheme,
  onClose,
}: SettingsOverlayProps) {
  const isDark = theme === 'dark';

  const localeOptions = locales.map((code) => ({
    value: code,
    label: LOCALE_LABELS[code] ?? code.toUpperCase(),
  }));

  return (
    <ModalOverlay isOpen={isOpen} theme={theme} onClose={onClose}>
      <SurfaceCard
        theme={theme}
        className={`w-full max-w-md p-6 sm:p-8 flex flex-col gap-6 ${
          isDark ? 'text-[#F4F4F0]' : 'text-[#141413]'
        }`}
      >
        <div
          role="dialog"
          aria-modal="true"
          aria-label={translations.settingsTitle}
          className="flex flex-col gap-6"
        >
          <h2 className="text-xl sm:text-2xl font-bold tracking-tight">
            {translations.settingsTitle}
          </h2>

          <div className="flex flex-col gap-4">
            {locales.length > 1 && (
              <div className="flex items-center justify-between gap-4">
                <label
                  htmlFor="settings-language"
                  className={`text-sm font-medium ${
                    isDark ? 'text-[#D4D4CE]' : 'text-[#2B2B28]'
                  }`}
                >
                  {translations.languageLabel}
                </label>

                <Select
                  id="settings-language"
                  value={locale}
                  options={localeOptions}
                  theme={theme}
                  onChange={onChangeLocale}
                />
              </div>
            )}

            <div className="flex items-center justify-between gap-4">
              <span
                className={`text-sm font-medium ${
                  isDark ? 'text-[#D4D4CE]' : 'text-[#2B2B28]'
                }`}
              >
                {translations.themeLabel}
              </span>

              <Switch
                id="settings-theme"
                checked={isDark}
                onChange={onToggleTheme}
                theme={theme}
                ariaLabel={translations.toggleThemeAriaLabel}
                label={isDark ? translations.themeDarkLabel : translations.themeLightLabel}
              />
            </div>
          </div>

          <Button
            theme={theme}
            variant="primary"
            onClick={onClose}
            className="w-full min-h-[48px] px-6 text-sm sm:text-base"
          >
            {translations.closeButton}
          </Button>
        </div>
      </SurfaceCard>
    </ModalOverlay>
  );
}
