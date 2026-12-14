import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import Logo from './ui/Logo'
import { navLinks, whatsappUrl } from '../data/site'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Cierra el menú móvil con Escape
  useEffect(() => {
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  const solid = scrolled || open

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,padding] duration-300 ${
        solid ? 'bg-cream-50/90 py-3 shadow-[0_1px_0_rgb(0_0_0/0.06)] backdrop-blur-md' : 'bg-transparent py-5'
      }`}
    >
      <div className="container-page flex items-center justify-between gap-6">
        <a href="#inicio" aria-label="Patricia Santander, ir al inicio">
          <Logo />
        </a>

        <nav aria-label="Principal" className="hidden lg:block">
          <ul className="flex items-center gap-8">
            {navLinks.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="text-sm font-medium text-ink/80 transition-colors hover:text-teal-600">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <a
          href={whatsappUrl()}
          target="_blank"
          rel="noreferrer"
          className="hidden rounded-full bg-teal-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-teal-700 lg:inline-flex"
        >
          Agendar hora
        </a>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="menu-movil"
          aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
          className="-mr-2 rounded-lg p-2 text-ink lg:hidden"
        >
          {open ? <X className="size-6" /> : <Menu className="size-6" />}
        </button>
      </div>

      <div
        id="menu-movil"
        hidden={!open}
        className="container-page lg:hidden"
      >
        <ul className="mt-3 border-t border-ink/10 pt-3 pb-2">
          {navLinks.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                onClick={() => setOpen(false)}
                className="block rounded-lg px-2 py-3 text-base font-medium text-ink hover:bg-teal-50"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <a
          href={whatsappUrl()}
          target="_blank"
          rel="noreferrer"
          className="mb-3 flex justify-center rounded-full bg-teal-600 px-5 py-3 font-semibold text-white"
        >
          Agendar hora
        </a>
      </div>
    </header>
  )
}
