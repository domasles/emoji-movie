import type { ThemeMode } from '../types/game';

interface MovieCardProps {
  imageUrl: string;
  title: string;
  isRevealed: boolean;
  theme: ThemeMode;
}

export function MovieCard({ imageUrl, title, isRevealed, theme }: MovieCardProps) {
  const isDark = theme === 'dark';

  return (
    <section
      className={`relative w-full aspect-[16/10] rounded-2xl border overflow-hidden flex items-center justify-center transition-colors duration-300 ${
        isDark
          ? 'bg-[#181816] border-[#2C2C28]'
          : 'bg-white border-[#E2E2DC]'
      }`}
    >
      {/* Unrevealed state */}
      <div
        aria-hidden={isRevealed}
        className={`absolute inset-0 flex items-center justify-center select-none p-6 text-center transition-opacity duration-200 ${
          isRevealed ? 'opacity-0 pointer-events-none' : 'opacity-100'
        }`}
      >
        <span
          className={`text-8xl sm:text-9xl lg:text-[8.5rem] font-semibold leading-none transition-colors duration-300 ${
            isDark ? 'text-[#3A3A35]' : 'text-[#D6D6CE]'
          }`}
        >
          ?
        </span>
      </div>

      {/* Revealed state */}
      <img
        src={imageUrl}
        alt={title}
        className={`w-full h-full object-cover transition-opacity duration-300 ${
          isRevealed ? 'opacity-100' : 'opacity-0'
        }`}
      />
    </section>
  );
}
