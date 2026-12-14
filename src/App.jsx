import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Sobre from './components/Sobre'
import Peritajes from './components/Peritajes'
import Servicios from './components/Servicios'
import Trayectoria from './components/Trayectoria'
import Formacion from './components/Formacion'
import Contacto from './components/Contacto'
import Footer from './components/Footer'
import WhatsAppFlotante from './components/WhatsAppFlotante'
import useReveal from './hooks/useReveal'

export default function App() {
  useReveal()

  return (
    <>
      <a
        href="#contenido"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-lg focus:bg-white focus:px-4 focus:py-2 focus:shadow"
      >
        Saltar al contenido
      </a>
      <Navbar />
      <main id="contenido">
        <Hero />
        <Sobre />
        <Peritajes />
        <Servicios />
        <Trayectoria />
        <Formacion />
        <Contacto />
      </main>
      <Footer />
      <WhatsAppFlotante />
    </>
  )
}
