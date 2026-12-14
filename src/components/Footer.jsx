import Logo from './ui/Logo'
import { contacto, navLinks, whatsappUrl } from '../data/site'

export default function Footer() {
  return (
    <footer className="bg-teal-900 text-teal-100/70">
      <div className="container-page py-16">
        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <Logo inverted />
            <p className="mt-5 max-w-xs text-sm leading-relaxed">
              Psicóloga perito forense, acreditada en las Cortes de Apelaciones del país (2026–2027). Atención psicológica y peritajes en {contacto.comuna}.
            </p>
          </div>

          <nav aria-label="Pie de página">
            <p className="text-sm font-semibold text-white">Secciones</p>
            <ul className="mt-4 space-y-2.5 text-sm">
              {navLinks.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="transition-colors hover:text-white">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <p className="text-sm font-semibold text-white">Contacto</p>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <a href={whatsappUrl()} target="_blank" rel="noreferrer" className="hover:text-white">
                  WhatsApp {contacto.telefonoVisible}
                </a>
              </li>
              <li>
                <a href={`mailto:${contacto.email}`} className="break-all hover:text-white">
                  {contacto.email}
                </a>
              </li>
              <li>
                <a href={contacto.mapsUrl} target="_blank" rel="noreferrer" className="hover:text-white">
                  {contacto.centro}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-2 border-t border-white/10 pt-8 text-xs sm:flex-row sm:justify-between">
          <p>
            © {new Date().getFullYear()} {contacto.nombre}. Todos los derechos reservados.
          </p>
          {contacto.registroSIS && <p>Registro Superintendencia de Salud N° {contacto.registroSIS}</p>}
        </div>
      </div>
    </footer>
  )
}
