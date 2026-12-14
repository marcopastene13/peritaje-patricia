import { useState } from 'react'
import { CircleCheck, Clock, Mail, MapPin } from 'lucide-react'
import SectionHeading from './ui/SectionHeading'
import WhatsAppIcon from './ui/WhatsAppIcon'
import { contacto, motivosConsulta, whatsappUrl } from '../data/site'

const inicial = { nombre: '', telefono: '', motivo: motivosConsulta[0], mensaje: '' }

const inputClass =
  'w-full rounded-xl border border-ink/15 bg-cream-50 px-4 py-3 text-ink placeholder:text-muted/60 transition focus:border-teal-500 focus:bg-white focus:ring-4 focus:ring-teal-500/15 focus:outline-none'

export default function Contacto() {
  const [form, setForm] = useState(inicial)
  const [linkEnviado, setLinkEnviado] = useState(null)

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const onSubmit = (e) => {
    e.preventDefault()
    const lineas = [
      `Hola Patricia, mi nombre es ${form.nombre.trim()}.`,
      `Motivo: ${form.motivo}`,
      form.telefono && `Teléfono: ${form.telefono.trim()}`,
      form.mensaje && `\n${form.mensaje.trim()}`,
    ].filter(Boolean)
    const url = whatsappUrl(lineas.join('\n'))
    window.open(url, '_blank', 'noopener')
    setLinkEnviado(url)
  }

  const datos = [
    {
      icon: WhatsAppIcon,
      label: 'WhatsApp',
      contenido: contacto.telefonoVisible,
      href: whatsappUrl(),
      externo: true,
    },
    { icon: Mail, label: 'Correo', contenido: contacto.email, href: `mailto:${contacto.email}` },
    {
      icon: MapPin,
      label: 'Consulta',
      contenido: (
        <>
          {contacto.centro}
          <br />
          {contacto.comuna}
        </>
      ),
      href: contacto.mapsUrl,
      externo: true,
    },
    {
      icon: Clock,
      label: 'Horario',
      contenido: contacto.horario.map((h) => (
        <span key={h.dias} className="block">
          {h.dias}: <span className="tabular-nums">{h.horas}</span>
        </span>
      )),
    },
  ]

  return (
    <section id="contacto" className="bg-cream-100 py-24 sm:py-32">
      <div className="container-page">
        <SectionHeading eyebrow="Contacto" title="Contacto profesional">
          Para coordinar evaluaciones periciales o revisar los antecedentes técnicos de una causa.
        </SectionHeading>

        <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          <ul className="reveal flex flex-col gap-4">
            {datos.map((d) => {
              const Contenido = (
                <>
                  <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-teal-600 text-white">
                    <d.icon className="size-5" aria-hidden="true" />
                  </span>
                  <span>
                    <span className="block text-xs font-semibold tracking-wide text-muted uppercase">{d.label}</span>
                    <span className="mt-0.5 block font-medium text-ink">{d.contenido}</span>
                  </span>
                </>
              )
              const base = 'flex h-full items-center gap-4 rounded-3xl bg-white p-6 shadow-sm'
              return (
                <li key={d.label} className="lg:flex-1">
                  {d.href ? (
                    <a
                      href={d.href}
                      {...(d.externo && { target: '_blank', rel: 'noreferrer' })}
                      className={`${base} transition hover:shadow-lg hover:shadow-teal-900/[0.06]`}
                    >
                      {Contenido}
                    </a>
                  ) : (
                    <div className={base}>{Contenido}</div>
                  )}
                </li>
              )
            })}
          </ul>

          <div className="reveal rounded-3xl bg-white p-7 shadow-sm sm:p-8" style={{ '--reveal-delay': '100ms' }}>
            {linkEnviado ? (
              <div className="flex h-full flex-col items-center justify-center py-10 text-center" role="status">
                <CircleCheck className="size-14 text-teal-500" aria-hidden="true" />
                <h3 className="mt-5 font-display text-2xl font-medium text-ink">¡Listo! Se abrió WhatsApp</h3>
                <p className="mt-2 max-w-sm text-muted">
                  Solo falta presionar <strong>enviar</strong> en WhatsApp. Si no se abrió,{' '}
                  <a href={linkEnviado} target="_blank" rel="noreferrer" className="font-medium text-teal-600 underline">
                    haz clic aquí
                  </a>
                  .
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setForm(inicial)
                    setLinkEnviado(null)
                  }}
                  className="mt-6 text-sm font-medium text-muted underline hover:text-ink"
                >
                  Escribir otro mensaje
                </button>
              </div>
            ) : (
              <form onSubmit={onSubmit} className="space-y-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="nombre" className="mb-1.5 block text-sm font-medium text-ink">
                      Nombre
                    </label>
                    <input
                      id="nombre"
                      name="nombre"
                      required
                      autoComplete="name"
                      value={form.nombre}
                      onChange={onChange}
                      className={inputClass}
                      placeholder="Tu nombre"
                    />
                  </div>
                  <div>
                    <label htmlFor="telefono" className="mb-1.5 block text-sm font-medium text-ink">
                      Teléfono <span className="font-normal text-muted">(opcional)</span>
                    </label>
                    <input
                      id="telefono"
                      name="telefono"
                      type="tel"
                      autoComplete="tel"
                      value={form.telefono}
                      onChange={onChange}
                      className={inputClass}
                      placeholder="+56 9"
                    />
                  </div>
                </div>

                <fieldset>
                  <legend className="mb-2 text-sm font-medium text-ink">Motivo de consulta</legend>
                  <div className="flex flex-wrap gap-2">
                    {motivosConsulta.map((m) => (
                      <label
                        key={m}
                        className="cursor-pointer rounded-full border border-ink/15 px-4 py-2 text-sm text-ink transition has-checked:border-teal-600 has-checked:bg-teal-600 has-checked:text-white has-focus-visible:ring-4 has-focus-visible:ring-teal-500/25"
                      >
                        <input
                          type="radio"
                          name="motivo"
                          value={m}
                          checked={form.motivo === m}
                          onChange={onChange}
                          className="sr-only"
                        />
                        {m}
                      </label>
                    ))}
                  </div>
                </fieldset>

                <div>
                  <label htmlFor="mensaje" className="mb-1.5 block text-sm font-medium text-ink">
                    Mensaje <span className="font-normal text-muted">(opcional)</span>
                  </label>
                  <textarea
                    id="mensaje"
                    name="mensaje"
                    rows={4}
                    value={form.mensaje}
                    onChange={onChange}
                    className={`${inputClass} resize-none`}
                    placeholder="Cuéntame brevemente tu consulta…"
                  />
                </div>

                <button
                  type="submit"
                  className="flex w-full items-center justify-center gap-2 rounded-full bg-teal-600 py-4 font-semibold text-white transition hover:bg-teal-700 active:scale-[0.99]"
                >
                  <WhatsAppIcon /> Enviar por WhatsApp
                </button>
                <p className="text-center text-xs text-muted">
                  Tu información es confidencial y solo se usa para responder tu consulta.
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
