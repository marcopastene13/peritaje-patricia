import Icon from './ui/Icon'
import { aniosExperiencia, contacto, enfoques, rasgos } from '../data/site'

export default function Sobre() {
  return (
    <section id="sobre" className="py-24 sm:py-32">
      <div className="container-page grid gap-16 lg:grid-cols-2 lg:gap-20">
        <div className="reveal">
          <p className="text-xs font-semibold tracking-[0.2em] text-teal-500 uppercase">Sobre mí</p>
          <h2 className="mt-3 font-display text-3xl leading-tight font-medium text-ink sm:text-4xl">
            {aniosExperiencia} años acompañando personas y familias
          </h2>
          <div className="mt-6 space-y-4 text-lg leading-relaxed text-muted">
            <p>
              Soy psicóloga perito forense, acreditada en las Cortes de Apelaciones del país (2026–2027), con experiencia en atención psicológica y pericia forense. Trabajo con
              niños, adolescentes, adultos y familias desde una mirada integradora y centrada en la persona.
            </p>
            <p>
              Mi labor terapéutica se desarrolla en el <strong className="font-semibold text-ink">{contacto.centro}</strong>,
              en Maipú. En paralelo ejerzo como perito judicial independiente, elaborando informes técnicos para causas
              de familia y penales.
            </p>
          </div>

          <ul className="mt-8 flex flex-wrap gap-2" aria-label="Enfoques terapéuticos">
            {enfoques.map((e) => (
              <li key={e} className="rounded-full bg-teal-50 px-4 py-1.5 text-sm font-medium text-teal-700">
                {e}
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
