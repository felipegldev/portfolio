export default function OtterIcon({ size = 34, className = '' }) {
  return (
    <svg
      className={`fgl-otter ${className}`}
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* cola */}
      <path
        d="M6 34c-2.5 1.5-3 4.5-1 6.5 2 2 5 1 6-1.5"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />

      {/* cuerpo */}
      <ellipse cx="21" cy="30" rx="12" ry="10" fill="currentColor" opacity="0.16" />
      <ellipse cx="21" cy="30" rx="12" ry="10" stroke="currentColor" strokeWidth="2" />

      {/* cabeza */}
      <circle cx="20" cy="15" r="9" fill="currentColor" opacity="0.16" />
      <circle cx="20" cy="15" r="9" stroke="currentColor" strokeWidth="2" />

      {/* orejas */}
      <circle cx="13.5" cy="9.5" r="2.4" fill="currentColor" opacity="0.16" />
      <circle cx="13.5" cy="9.5" r="2.4" stroke="currentColor" strokeWidth="1.6" />
      <circle cx="26.5" cy="9.5" r="2.4" fill="currentColor" opacity="0.16" />
      <circle cx="26.5" cy="9.5" r="2.4" stroke="currentColor" strokeWidth="1.6" />

      {/* hocico */}
      <ellipse cx="20" cy="18.5" rx="4.5" ry="3.4" fill="currentColor" opacity="0.16" />
      <ellipse cx="20" cy="18.5" rx="4.5" ry="3.4" stroke="currentColor" strokeWidth="1.6" />

      {/* ojos y nariz */}
      <circle cx="17" cy="13.5" r="1.3" fill="currentColor" />
      <circle cx="23" cy="13.5" r="1.3" fill="currentColor" />
      <circle cx="20" cy="17.5" r="1" fill="currentColor" />

      {/* bracito sosteniendo el laptop */}
      <path
        d="M14 27c2 2 4 3 7 3"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />

      {/* laptop */}
      <rect x="24" y="24" width="16" height="10.5" rx="1.6" stroke="currentColor" strokeWidth="1.8" fill="none" />
      <rect x="25.3" y="25.3" width="13.4" height="7.9" rx="0.8" fill="var(--blue-bright)" opacity="0.55" />
      <path d="M23 34.5h18" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}