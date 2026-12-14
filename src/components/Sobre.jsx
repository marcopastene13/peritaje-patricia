import Icon from './ui/Icon'
import { BadgeCheck } from 'lucide-react'
import { credenciales, presentacion, rasgos } from '../data/site'

export default function Sobre() {
  return (
    <section id="sobre" className="py-24 sm:py-32">
      <div className="container-page grid gap-16 lg:grid-cols-2 lg:gap-20">
        <div className="reveal">
          <p className="text-xs font-semibold tracking-[0.2em] text-teal-500 uppercase">Sobre mí</p>
          <h2 className="mt-3 font-display text-3xl leading-tight font-medium text-ink sm:text-4xl">
            Experiencia clínica y rigor pericial
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-muted">{presentacion}</p>

          <ul className="mt-8 space-y-3" aria-label="Credenciales">
            {credenciales.map((c) => (
              <li key={c} className="flex items-start gap-3 text-ink">
                <BadgeCheck className="mt-0.5 size-5 shrink-0 text-teal-500" aria-hidden="true" />
                <span>{c}</span>
              </li>
            ))}
          </ul>
        </div>

        <ul className="grid gap-4 sm:grid-cols-2">
          {rasgos.map((r, i) => (
            <li
              key={r.titulo}
              className="reveal rounded-3xl border border-ink/[0.06] bg-white p-7 shadow-sm shadow-teal-900/[0.03]"
              style={{ '--reveal-delay': `${i * 80}ms` }}
            >
              <span className="grid size-11 place-items-center rounded-2xl bg-cream-100 text-teal-600">
                <Icon name={r.icon} className="size-5" />
              </span>
              <h3 className="mt-5 font-semibold text-ink">{r.titulo}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{r.texto}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
