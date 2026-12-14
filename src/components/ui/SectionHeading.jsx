export default function SectionHeading({ eyebrow, title, children, align = 'center', dark = false }) {
  const centered = align === 'center'
  return (
    <div className={`reveal mb-14 max-w-2xl ${centered ? 'mx-auto text-center' : ''}`}>
      <p className={`text-xs font-semibold tracking-[0.2em] uppercase ${dark ? 'text-gold-300' : 'text-teal-500'}`}>
        {eyebrow}
      </p>
      <h2
        className={`mt-3 font-display text-3xl leading-tight font-medium sm:text-4xl ${dark ? 'text-white' : 'text-ink'}`}
      >
        {title}
      </h2>
      {children && (
        <p className={`mt-4 text-base leading-relaxed sm:text-lg ${dark ? 'text-teal-100/80' : 'text-muted'}`}>
          {children}
        </p>
      )}
    </div>
  )
}
