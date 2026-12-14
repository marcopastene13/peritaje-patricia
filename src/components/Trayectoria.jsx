import SectionHeading from './ui/SectionHeading'
import { experiencia } from '../data/site'

export default function Trayectoria() {
  return (
    <section id="trayectoria" className="bg-cream-100 py-24 sm:py-32">
      <div className="container-page">
        <SectionHeading eyebrow="Experiencia" title="Trayectoria profesional" />

        <ol className="relative mx-auto max-w-3xl border-l border-teal-600/20 pl-8 sm:pl-12">
          {experiencia.map((e, i) => (
            <li key={`${e.lugar}-${e.periodo}`} className="reveal relative pb-12 last:pb-0" style={{ '--reveal-delay': `${i * 80}ms` }}>
              <span
                aria-hidden="true"
                className="absolute top-1.5 -left-[calc(2rem+5px)] size-2.5 rounded-full bg-teal-600 ring-4 ring-cream-100 sm:-left-[calc(3rem+5px)]"
              />
              <div className="flex flex-wrap items-center gap-3">
                <span className="text-sm font-semibold text-teal-600 tabular-nums">{e.periodo}</span>
                <span className="rounded-full bg-white px-2.5 py-0.5 text-xs font-medium text-muted">{e.area}</span>
              </div>
              <h3 className="mt-2 font-display text-xl font-medium text-ink sm:text-2xl">{e.cargo}</h3>
              <p className="mt-1 text-sm font-medium text-teal-700">{e.lugar}</p>
              <p className="mt-3 leading-relaxed text-muted">{e.texto}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
