function Logo() {
  return (
    <span className="flex items-center gap-3 text-ink">
      <svg viewBox="0 0 32 32" className="h-9 w-9 shrink-0" aria-hidden="true">
        <rect width="32" height="32" rx="8" fill="#1B1F52" />
        <g fill="none" stroke="#F3A9C0" strokeWidth="2">
          <circle cx="10" cy="10" r="4" />
          <circle cx="22" cy="22" r="4" />
          <circle cx="10" cy="22" r="4" />
        </g>
        <circle cx="22" cy="10" r="5" fill="#fff" />
      </svg>
      <span className="text-lg font-semibold tracking-tight whitespace-nowrap">XYZ Institution</span>
    </span>
  );
}

export default Logo;
