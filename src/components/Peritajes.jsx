import { ArrowRight } from 'lucide-react'
import Icon from './ui/Icon'
import SectionHeading from './ui/SectionHeading'
import WhatsAppIcon from './ui/WhatsAppIcon'
import { instituciones, peritajes, procesoPeritaje, whatsappUrl } from '../data/site'

export default function Peritajes() {
  return (
    <section id="peritajes" className="relative overflow-hidden bg-teal-800 py-24 text-white sm:py-32">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.07] [background-image:radial-gradient(circle_at_1px_1px,white_1px,transparent_0)] [background-size:28px_28px]"
      />
      <div className="container-page relative">
        <SectionHeading eyebrow="Pericia forense" title="Peritajes psicológicos para tribunales" dark>
          Informes periciales con rigor técnico-científico, para causas de familia y penales.
        </SectionHeading>

        <ul className="grid gap-px overflow-hidden rounded-3xl bg-white/10 sm:grid-cols-2 lg:grid-cols-3">
          {peritajes.map((p, i) => (
            <li
              key={p.titulo}
              className="reveal group bg-teal-800 p-8 transition-colors hover:bg-teal-700"
              style={{ '--reveal-delay': `${(i % 3) * 80}ms` }}
            >
              <Icon name={p.icon} className="size-7 text-gold-300" />
              <h3 className="mt-5 text-lg font-semibold">{p.titulo}</h3>
              <p className="mt-2 text-sm leading-relaxed text-teal-100/75">{p.texto}</p>
            </li>
          ))}
        </ul>

        {/* Proceso */}
        <div className="mt-24">
          <h3 className="reveal text-center font-display text-2xl font-medium sm:text-3xl">¿Cómo es el proceso?</h3>
          <ol className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {procesoPeritaje.map((paso, i) => (
              <li key={paso.titulo} className="reveal relative" style={{ '--reveal-delay': `${i * 100}ms` }}>
                <span className="font-display text-5xl font-light text-gold-300/80">0{i + 1}</span>
                <h4 className="mt-3 font-semibold">{paso.titulo}</h4>
                <p className="mt-2 text-sm leading-relaxed text-teal-100/75">{paso.texto}</p>
              </li>
            ))}
          </ol>
        </div>

        {/* CTA */}
        <div className="reveal mt-20 flex flex-col items-start justify-between gap-8 rounded-3xl bg-cream-100 p-8 text-ink sm:p-10 lg:flex-row lg:items-center">
          <div>
            <h3 className="font-display text-2xl font-medium">¿Necesitas un peritaje psicológico?</h3>
            <p className="mt-2 max-w-xl text-muted">
              Cuéntame brevemente tu caso y te indico si corresponde, los plazos y los pasos a seguir.
            </p>
            <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-1 text-sm text-teal-700">
              {instituciones.map((inst) => (
                <li key={inst} className="flex items-center gap-1.5">
                  <ArrowRight className="size-3.5" aria-hidden="true" /> {inst}
                </li>
              ))}
            </ul>
          </div>
          <a
            href={whatsappUrl('Hola Patricia, necesito información sobre un peritaje psicológico.')}
            target="_blank"
            rel="noreferrer"
            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-teal-600 px-7 py-3.5 font-semibold text-white transition hover:bg-teal-700"
          >
            <WhatsAppIcon /> Consultar por peritaje
          </a>
        </div>
      </div>
    </section>
  )
}
