type Props = { className?: string };

export function IconeCama({ className }: Props) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M3 18v-7a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v7" />
      <path d="M3 15h18" />
      <path d="M7 9V7a1 1 0 0 1 1-1h3a1 1 0 0 1 1 1v2" />
      <path d="M3 18v2M21 18v2" />
    </svg>
  );
}

export function IconeRelogio({ className }: Props) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 7.5V12l3 1.8" />
    </svg>
  );
}

export function IconeOnibus({ className }: Props) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="4" y="4" width="16" height="12" rx="2" />
      <path d="M4 10h16" />
      <path d="M7 16v2M17 16v2" />
      <path d="M8 13h.01M16 13h.01" />
    </svg>
  );
}

export function IconeCaminhante({ className }: Props) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="13" cy="4.4" r="1.9" />
      <path d="M12.4 9.2 9.6 11l-1.3 3.4" />
      <path d="m12.4 9.2 2.6 1.3.9 3.1" />
      <path d="m13.3 13.6-.7 3.1L10 21" />
      <path d="m15.9 13.6 1.6 3.2L18 21" />
      <path d="M6.4 20.6 8 10.8" />
    </svg>
  );
}

export function IconeMarcador({ className }: Props) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 21s6.5-5.7 6.5-10.4A6.5 6.5 0 0 0 5.5 10.6C5.5 15.3 12 21 12 21Z" />
      <circle cx="12" cy="10.4" r="2.3" />
    </svg>
  );
}

export function IconeSeta({ className }: Props) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 12h13" />
      <path d="m13 7 5 5-5 5" />
    </svg>
  );
}

export function IconeCheque({ className }: Props) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path className="tracoCheque" d="m5 12.6 4.4 4.4L19 7.4" />
    </svg>
  );
}

export function Basilica({ className }: Props) {
  return (
    <svg viewBox="0 0 420 260" className={className} fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M210 18v22M201 29h18" />
      <path d="M210 40c-16 8-26 22-26 40v18h52v-18c0-18-10-32-26-40Z" />
      <path d="M184 98h52" />
      <path d="M177 98c-8 10-12 22-12 36v76h90v-76c0-14-4-26-12-36" />
      <path d="M198 210v-34a12 12 0 0 1 24 0v34" />
      <path d="M195 148h30M210 138v20" />
      <path d="M113 88v-18M106 79h14" />
      <path d="M113 88c-11 6-17 15-17 27v95h34v-95c0-12-6-21-17-27Z" />
      <path d="M105 148h16M113 140v16" />
      <path d="M307 88v-18M300 79h14" />
      <path d="M307 88c-11 6-17 15-17 27v95h34v-95c0-12-6-21-17-27Z" />
      <path d="M299 148h16M307 140v16" />
      <path d="M96 210h-42v-46c0-9 6-16 14-16h28" />
      <path d="M324 210h42v-46c0-9-6-16-14-16h-28" />
      <path d="M66 210v-30a8 8 0 0 1 16 0v30" />
      <path d="M338 210v-30a8 8 0 0 1 16 0v30" />
      <path d="M30 232h360" />
      <path d="M54 210h312" />
    </svg>
  );
}
