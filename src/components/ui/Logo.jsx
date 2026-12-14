// Isotipo del logo (hexágono con estrella) redibujado en SVG para que se vea nítido en cualquier tamaño.
export function LogoMark({ className = 'size-9' }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <path
        d="M32 5 55.4 18.5v27L32 59 8.6 45.5v-27z"
        fill="currentColor"
        stroke="currentColor"
        strokeWidth="6"
        strokeLinejoin="round"
      />
      <path
        d="M32 16.5 45.4 24v16L32 47.5 18.6 40V24z"
        fill="var(--logo-bg, #fbf1e7)"
        stroke="var(--logo-bg, #fbf1e7)"
        strokeWidth="5"
        strokeLinejoin="round"
      />
      <g fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
        <path d="M32 13.5v37M13.5 32h37" />
        <path d="M32 21.5Q33.4 30.6 42.5 32 33.4 33.4 32 42.5 30.6 33.4 21.5 32 30.6 30.6 32 21.5z" fill="var(--logo-bg, #fbf1e7)" />
      </g>
    </svg>
  )
}

export default function Logo({ inverted = false }) {
  return (
    <span className="flex items-center gap-3">
      <LogoMark className={`size-9 shrink-0 ${inverted ? 'text-cream-100 [--logo-bg:var(--color-teal-800)]' : 'text-teal-600'}`} />
      <span className="flex flex-col leading-tight">
        <span className={`font-display text-lg font-semibold ${inverted ? 'text-white' : 'text-ink'}`}>
          Patricia Santander
        </span>
        <span className={`text-xs tracking-wide ${inverted ? 'text-teal-200' : 'text-teal-600'}`}>
          Peritajes psicológicos
        </span>
      </span>
    </span>
  )
}
