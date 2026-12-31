interface SelectOption {
  value: string;
  label: string;
}

interface SelectProps {
  id?: string;
  ariaLabel?: string;
  value: string;
  options: SelectOption[];
  theme: 'light' | 'dark';
  onChange: (value: string) => void;
  className?: string;
}

export function Select({
  id,
  ariaLabel,
  value,
  options,
  theme,
  onChange,
  className = '',
}: SelectProps) {
  const isDark = theme === 'dark';

  return (
    <div className={`relative inline-flex items-center ${className}`}>
      <select
        id={id}
        aria-label={ariaLabel}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={`appearance-none rounded-xl border pl-3.5 pr-8 py-2 font-mono text-xs sm:text-sm font-medium transition-colors duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 ${
          isDark
            ? 'bg-[#22221F] border-[#30302B] text-[#F4F4F0] hover:bg-[#2A2A26] focus-visible:ring-[#F4F4F0]'
            : 'bg-[#F8F8F6] border-[#EAEAE4] text-[#141413] hover:bg-[#EFEFEA] focus-visible:ring-[#141413]'
        }`}
      >
        {options.map((opt) => (
          <option
            key={opt.value}
            value={opt.value}
            className={
              isDark
                ? 'bg-[#181816] text-[#F4F4F0]'
                : 'bg-white text-[#141413]'
            }
          >
            {opt.label}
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
  );
}
