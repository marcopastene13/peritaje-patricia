import { BadgeCheck, GraduationCap } from 'lucide-react'
import SectionHeading from './ui/SectionHeading'
import { formacion } from '../data/site'

export default function Formacion() {
  const { titulo, acreditaciones, postitulos } = formacion
  const ordenados = [...postitulos].sort((a, b) => b.anio - a.anio)

  return (
    <section id="formacion" className="py-24 sm:py-32">
      <div className="container-page grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <div>
          <SectionHeading eyebrow="Formación" title="Educación y especialización" align="left" />
          <div className="reveal rounded-3xl bg-teal-600 p-8 text-white">
            <GraduationCap className="size-8 text-gold-300" aria-hidden="true" />
            <p className="mt-6 text-sm text-teal-100">Título profesional · {titulo.anio}</p>
            <p className="mt-1 font-display text-2xl font-medium">{titulo.titulo}</p>
            <p className="mt-1 text-teal-100">{titulo.inst}</p>
            <ul className="mt-6 space-y-2 border-t border-white/15 pt-5 text-sm">
              {acreditaciones.map((a) => (
                <li key={a} className="flex items-start gap-2">
                  <BadgeCheck className="mt-0.5 size-4 shrink-0 text-gold-300" aria-hidden="true" />
                  {a}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <ul className="divide-y divide-ink/10 self-end border-y border-ink/10">
          {ordenados.map((f, i) => (
            <li
              key={f.titulo}
              className="reveal grid grid-cols-[4rem_1fr] gap-4 py-5"
              style={{ '--reveal-delay': `${i * 50}ms` }}
            >
              <span className="font-display text-lg text-teal-600 tabular-nums">{f.anio}</span>
              <div>
                <p className="font-medium text-ink">{f.titulo}</p>
                <p className="mt-0.5 text-sm text-muted">{f.inst}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
