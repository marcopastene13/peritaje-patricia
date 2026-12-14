import { ArrowRight, MapPin, Video } from 'lucide-react'
import WhatsAppIcon from './ui/WhatsAppIcon'
import { LogoMark } from './ui/Logo'
import { cifras, contacto, whatsappUrl } from '../data/site'

export default function Hero() {
  return (
    <section id="inicio" className="relative overflow-hidden bg-cream-100 pt-32 pb-20 sm:pt-40 lg:pb-28">
      {/* Isotipo decorativo de fondo */}
      <LogoMark className="pointer-events-none absolute -top-24 -right-24 hidden size-[28rem] lg:block text-teal-600/[0.05] [--logo-bg:transparent]" />

      <div className="container-page relative grid items-center gap-14 lg:grid-cols-[1.15fr_0.85fr]">
        <div>
          <p className="reveal inline-flex items-center gap-2 rounded-2xl border border-teal-600/15 bg-white/60 px-4 py-1.5 text-xs font-semibold tracking-wide text-teal-600">
            <span className="size-1.5 shrink-0 rounded-full bg-teal-500" />
            <span>{contacto.acreditacion}</span>
          </p>

          <h1
            className="reveal mt-6 font-display text-[2.35rem] leading-[1.08] font-medium text-ink sm:text-6xl lg:text-[4.25rem]"
            style={{ '--reveal-delay': '80ms' }}
          >
            {contacto.nombre}
            <span className="mt-3 block text-2xl leading-snug text-teal-600 italic sm:text-3xl lg:text-4xl">
              {contacto.titulo}
            </span>
          </h1>

          <p
            className="reveal mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg"
            style={{ '--reveal-delay': '160ms' }}
          >
            Peritajes psicológicos con metodologías replicables e instrumentos psicométricos validados
            internacionalmente, para causas penales, de familia, civiles y laborales (incluida Ley Karin).
            {' '}{contacto.cargoCentro}.
          </p>

          <div className="reveal mt-9 flex flex-wrap gap-3" style={{ '--reveal-delay': '240ms' }}>
            <a
              href={whatsappUrl('Hola Patricia, quisiera coordinar una evaluación pericial.')}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-teal-600 px-7 py-3.5 font-semibold text-white shadow-lg shadow-teal-900/15 transition hover:bg-teal-700 active:scale-[0.98]"
            >
              <WhatsAppIcon /> Coordinar evaluación
            </a>
            <a
              href="#peritajes"
              className="group inline-flex items-center gap-2 rounded-full border border-ink/15 px-7 py-3.5 font-semibold text-ink transition hover:border-teal-600 hover:text-teal-600"
            >
              Áreas de práctica
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
            </a>
          </div>

          <dl
            className="reveal mt-12 grid max-w-lg grid-cols-3 divide-x divide-ink/10 border-t border-ink/10 pt-6"
            style={{ '--reveal-delay': '320ms' }}
          >
            {cifras.map((c) => (
              <div key={c.label} className="px-4 first:pl-0">
                <dt className="sr-only">{c.label}</dt>
                <dd className="font-display text-3xl font-medium text-teal-600 sm:text-4xl">{c.valor}</dd>
                <dd className="mt-1 text-xs leading-snug text-muted sm:text-sm">{c.label}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="reveal relative mx-auto w-full max-w-sm lg:max-w-none" style={{ '--reveal-delay': '200ms' }}>
          <div className="absolute inset-0 translate-x-4 translate-y-4 rounded-t-full rounded-b-[2rem] bg-teal-600/10" />
          <picture>
            <source srcSet="/images/patricia.webp" type="image/webp" />
            <img
              src="/images/patricia.jpg"
              alt="Retrato de Patricia Santander Pérez, psicóloga y perito judicial"
              width="640"
              height="800"
              fetchPriority="high"
              className="relative aspect-[4/5] w-full rounded-t-full rounded-b-[2rem] object-cover object-top shadow-2xl shadow-teal-900/20"
            />
          </picture>

          <div className="absolute -bottom-6 -left-4 flex items-center gap-3 rounded-2xl bg-white px-4 py-3 shadow-xl shadow-teal-900/10 sm:-left-8">
            <span className="grid size-10 place-items-center rounded-full bg-teal-50 text-teal-600">
              <MapPin className="size-5" aria-hidden="true" />
            </span>
            <span className="text-sm leading-tight">
              <span className="block font-semibold text-ink">Maipú, Santiago</span>
              <span className="flex items-center gap-1 text-muted">
                <Video className="size-3.5" aria-hidden="true" /> también online
              </span>
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}
