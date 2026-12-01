/** El hexágono con la marca de verificación de CrmActiva, en verde. `claro` es la versión para fondos blancos. */
export default function Logo({ size = 34, className = "", claro = false }: { size?: number; className?: string; claro?: boolean }) {
  const id = claro ? "crLogoC" : "crLogo";
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" className={className} aria-hidden>
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
          {claro
            ? <><stop offset="0" stopColor="#0a5a41" /><stop offset="1" stopColor="#0ea36c" /></>
            : <><stop offset="0" stopColor="#d4ff7a" /><stop offset=".55" stopColor="#c7fb6b" /><stop offset="1" stopColor="#7fd66a" /></>}
        </linearGradient>
      </defs>
      <path d="M32 4 L56 18 V46 L32 60 L8 46 V18 Z" fill="none" stroke={`url(#${id})`} strokeWidth="6.5" strokeLinejoin="round" />
      <path d="M20 32 L29 41 L47 21" fill="none" stroke={`url(#${id})`} strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="56" cy="12" r="5.5" fill={claro ? "#c7fb6b" : "#c7fb6b"} stroke={claro ? "#fff" : "#043a2b"} strokeWidth="2.5" />
    </svg>
  );
}
