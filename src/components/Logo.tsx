interface LogoProps {
  className?: string;
}

export function Logo({ className = '' }: LogoProps) {
  return (
    <a
      href="#top"
      aria-label="RollCall — home"
      className={`group inline-flex items-center gap-2.5 ${className}`}
    >
      <span
        aria-hidden="true"
        className="grid h-9 w-9 place-items-center rounded-xl bg-navy text-white shadow-soft transition-transform duration-300 ease-out-soft group-hover:scale-[1.04]"
      >
        <svg
          width="18"
          height="18"
          viewBox="0 0 32 32"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M6 6h11.5a6.5 6.5 0 0 1 2.3 12.6L24 26h-4.6l-3.8-7.2H10V26H6V6Zm4 8.6h7a2.6 2.6 0 1 0 0-5.2h-7v5.2Z"
            fill="currentColor"
          />
          <circle cx="26" cy="7" r="2.5" fill="#EB8D2F" />
        </svg>
      </span>
      <span className="text-[15px] font-bold tracking-tight text-navy">
        RollCall
        <span className="ml-1 font-medium text-muted">NZ</span>
      </span>
    </a>
  );
}
