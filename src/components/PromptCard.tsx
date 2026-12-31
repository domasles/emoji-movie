import { useEffect, useRef, useState } from 'react';
import type { ThemeMode } from '../types/game';

interface PromptCardProps {
  emojis: string;
  title: string;
  year?: number;
  isRevealed: boolean;
  theme: ThemeMode;
}

export function PromptCard({
  emojis,
  title,
  year,
  isRevealed,
  theme,
}: PromptCardProps) {
  const isDark = theme === 'dark';
  const [shownTitle, setShownTitle] = useState(title);
  const [shownYear, setShownYear] = useState(year);
  const timeoutRef = useRef<number | null>(null);

  useEffect(() => {
    if (timeoutRef.current !== null) {
      window.clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }

    if (isRevealed) {
      setShownTitle(title);
      setShownYear(year);
    } else {
      timeoutRef.current = window.setTimeout(() => {
        setShownTitle(title);
        setShownYear(year);
      }, 300);
    }

    return () => {
      if (timeoutRef.current !== null) {
        window.clearTimeout(timeoutRef.current);
      }
    };
  }, [isRevealed, title, year]);

  return (
    <div
      className={`flex-1 min-w-0 rounded-xl border px-5 py-4 sm:px-7 sm:py-5 flex flex-col justify-center text-center transition-all duration-300 ease-out ${
        isDark
          ? 'bg-[#22221F] border-[#30302B]'
          : 'bg-[#F8F8F6] border-[#EAEAE4]'
      }`}
    >
      {/* Emojis row */}
      <div
        aria-hidden={isRevealed}
        className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
          isRevealed
            ? 'grid-rows-[0fr] opacity-0 pointer-events-none'
            : 'grid-rows-[1fr] opacity-100'
        }`}
      >
        <div className="overflow-hidden">
          <p className="w-full leading-normal tracking-wide break-words text-[clamp(2rem,5.5vw,3rem)]">
            {emojis}
          </p>
        </div>
      </div>

      {/* Movie title row */}
      <div
        aria-hidden={!isRevealed}
        className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
          isRevealed
            ? 'grid-rows-[1fr] opacity-100'
            : 'grid-rows-[0fr] opacity-0 pointer-events-none'
        }`}
      >
        <div className="overflow-hidden">
          <div className="w-full flex flex-col items-center justify-center gap-1">
            <h2
              className={`w-full font-semibold leading-tight text-balance break-words text-[clamp(1.25rem,3.2vw,2rem)] ${
                isDark ? 'text-[#F4F4F0]' : 'text-[#141413]'
              }`}
            >
              {shownTitle}
            </h2>
            {shownYear && (
              <span
                className={`font-mono text-xs sm:text-sm ${
                  isDark ? 'text-[#8E8E87]' : 'text-[#73736E]'
                }`}
              >
                {shownYear}
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
