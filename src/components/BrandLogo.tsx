interface BrandLogoProps {
  collapsed?: boolean;
}

export function BrandLogo({ collapsed = false }: BrandLogoProps) {
  return (
    <div className="flex items-center gap-3 shrink-0">
      <svg
        width="34"
        height="34"
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect
          width="36"
          height="36"
          rx="9"
          className="fill-[#0A4D68] dark:fill-[#0E6A8E]"
        />
        <path
          d="M18 8V28M8 18H28"
          stroke="white"
          strokeWidth="2.8"
          strokeLinecap="round"
          strokeOpacity="0.22"
        />
        <path
          d="M7 18.5H12.5L15.2 12L19.4 24L22.5 16L24.5 18.5H29"
          stroke="#22C55E"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="29" cy="18.5" r="2" fill="#FFFFFF" />
      </svg>
      {!collapsed && (
        <span className="font-display text-[15px] font-bold tracking-tight text-slate-900 dark:text-slate-100 whitespace-nowrap">
          CLINIC CONTROL <span className="text-[#0A4D68] dark:text-emerald-400">AI</span>
        </span>
      )}
    </div>
  );
}
