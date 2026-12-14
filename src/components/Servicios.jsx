import Icon from './ui/Icon'
import SectionHeading from './ui/SectionHeading'
import { servicios, whatsappUrl } from '../data/site'

export default function Servicios() {
  return (
    <section id="servicios" className="bg-cream-50 py-24 sm:py-32">
      <div className="container-page">
        <SectionHeading eyebrow="Atención psicológica" title="Un espacio para cada etapa de la vida">
          Atención psicológica integral con enfoque humanista e integrativo, presencial en Maipú u online.
        </SectionHeading>

        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {servicios.map((s, i) => (
            <li
              key={s.titulo}
              className="reveal group rounded-3xl border border-ink/[0.06] bg-white p-8 transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-teal-900/[0.06]"
              style={{ '--reveal-delay': `${(i % 3) * 80}ms` }}
            >
              <span className="grid size-12 place-items-center rounded-2xl bg-teal-50 text-teal-600 transition-colors group-hover:bg-teal-600 group-hover:text-white">
                <Icon name={s.icon} className="size-6" />
              </span>
              <h3 className="mt-6 text-lg font-semibold text-ink">{s.titulo}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{s.texto}</p>
            </li>
          ))}
        </ul>

        <div className="reveal mt-12 text-center">
          <a
            href={whatsappUrl('Hola Patricia, quisiera agendar una hora de atención psicológica.')}
            target="_blank"
            rel="noreferrer"
            className="inline-flex rounded-full bg-teal-600 px-8 py-3.5 font-semibold text-white transition hover:bg-teal-700"
          >
            Agendar una hora
          </a>
        </div>
      </div>
    </section>
  )
}
