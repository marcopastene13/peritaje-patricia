/*
 * Todo el contenido de la página vive aquí.
 * Para cambiar un teléfono, un texto o agregar un curso, edita solo este archivo.
 */

export const contacto = {
  nombre: 'Patricia Santander',
  titulo: 'Psicóloga perito forense',
  acreditacion: 'Acreditada en las Cortes de Apelaciones del país · 2026–2027',
  whatsapp: '56986431293', // sin "+" ni espacios
  telefonoVisible: '+56 9 8643 1293',
  email: 'cconsultapsicologica@gmail.com',
  centro: 'Centro Psicológico Centenario',
  comuna: 'Maipú, Región Metropolitana',
  mapsUrl: 'https://maps.app.goo.gl/MJi24h5HhqhCsfcQ8',
  horario: [
    { dias: 'Lunes a viernes', horas: '09:00 – 19:00' },
    { dias: 'Sábado', horas: '09:00 – 13:00' },
  ],
  modalidad: 'Presencial y online',
  // Si tiene número de registro en la Superintendencia de Salud, escríbelo aquí y aparecerá en el footer.
  registroSIS: '',
}

export const aniosExperiencia = 10

export const whatsappUrl = (mensaje = 'Hola Patricia, quisiera agendar una hora.') =>
  `https://wa.me/${contacto.whatsapp}?text=${encodeURIComponent(mensaje)}`

export const navLinks = [
  { label: 'Sobre mí', href: '#sobre' },
  { label: 'Peritajes', href: '#peritajes' },
  { label: 'Terapia', href: '#servicios' },
  { label: 'Trayectoria', href: '#trayectoria' },
  { label: 'Contacto', href: '#contacto' },
]

export const cifras = [
  { valor: `${aniosExperiencia}`, label: 'años de experiencia' },
  { valor: '+500', label: 'pacientes atendidos' },
  { valor: '+100', label: 'peritajes realizados' },
]

export const enfoques = ['Humanista', 'Integrativo', 'Cognitivo-conductual']

export const rasgos = [
  {
    icon: 'HeartHandshake',
    titulo: 'Alianza terapéutica',
    texto: 'Un vínculo de confianza para que el proceso sea seguro y transformador.',
  },
  {
    icon: 'Scale',
    titulo: 'Rigor forense',
    texto: 'Informes con respaldo técnico y científico, pensados para el tribunal.',
  },
  {
    icon: 'Sprout',
    titulo: 'Centrado en la persona',
    texto: 'Cada proceso se adapta a tus necesidades reales y a tu ritmo.',
  },
  {
    icon: 'BookOpen',
    titulo: 'Formación continua',
    texto: 'Actualización permanente en psicoterapia, psicodiagnóstico y pericia.',
  },
]

export const peritajes = [
  {
    icon: 'FileText',
    titulo: 'Daño psicológico',
    texto: 'Impacto psicológico en víctimas de delitos, accidentes o situaciones traumáticas, para causas penales y civiles.',
  },
  {
    icon: 'Users',
    titulo: 'Competencias parentales',
    texto: 'Habilidades y capacidades de progenitores en causas de cuidado personal y relación directa y regular.',
  },
  {
    icon: 'SearchCheck',
    titulo: 'Credibilidad del testimonio',
    texto: 'Coherencia y consistencia del relato en víctimas y testigos, especialmente niños, niñas y adolescentes.',
  },
  {
    icon: 'Brain',
    titulo: 'Estado mental',
    texto: 'Evaluación del estado mental de la persona al momento de los hechos en causas penales.',
  },
  {
    icon: 'Baby',
    titulo: 'Evaluación de NNA',
    texto: 'Entrevista y evaluación especializada de niños y adolescentes en contexto judicial.',
  },
  {
    icon: 'Gavel',
    titulo: 'Declaración en juicio',
    texto: 'Exposición y defensa técnica del informe como perito en audiencias de familia y penal.',
  },
]

export const instituciones = [
  'Tribunales de Familia',
  'Juzgados de Garantía',
  'Tribunales Orales en lo Penal',
  'Abogados particulares',
]

export const procesoPeritaje = [
  { titulo: 'Primer contacto', texto: 'Revisamos la causa, la pregunta pericial y los plazos del tribunal.' },
  { titulo: 'Evaluación', texto: 'Entrevistas, instrumentos psicológicos y revisión de antecedentes.' },
  { titulo: 'Informe pericial', texto: 'Documento técnico con metodología, resultados y conclusiones fundadas.' },
  { titulo: 'Juicio', texto: 'Declaración como perito y respuesta a las preguntas de las partes.' },
]

export const servicios = [
  {
    icon: 'User',
    titulo: 'Psicoterapia individual',
    texto: 'Para adultos y jóvenes: ansiedad, depresión, duelo, autoestima y desarrollo personal.',
  },
  {
    icon: 'Smile',
    titulo: 'Psicoterapia infanto-juvenil',
    texto: 'Niños y adolescentes con dificultades emocionales, conductuales o del desarrollo.',
  },
  {
    icon: 'Users',
    titulo: 'Terapia familiar',
    texto: 'Mejorar la comunicación, resolver conflictos y fortalecer los vínculos afectivos.',
  },
  {
    icon: 'ClipboardList',
    titulo: 'Psicodiagnóstico',
    texto: 'Evaluación completa con tests y entrevistas clínicas, con informe escrito.',
  },
  {
    icon: 'Compass',
    titulo: 'Orientación y consejería',
    texto: 'Apoyo en crisis, decisiones difíciles y cambios vitales. Sesiones breves y focalizadas.',
  },
  {
    icon: 'Video',
    titulo: 'Atención online',
    texto: 'Sesiones por videollamada, con la misma calidad que la atención presencial.',
  },
]

export const experiencia = [
  {
    periodo: '2026 — 2027',
    cargo: 'Psicóloga perito forense acreditada',
    lugar: 'Cortes de Apelaciones del país',
    texto: 'Acreditada como perito psicóloga ante las Cortes de Apelaciones de Chile para el período 2026–2027.',
    area: 'Forense',
  },
  {
    periodo: '2018 — hoy',
    cargo: 'Perito judicial forense independiente',
    lugar: 'Tribunales de Familia y Juzgados de Garantía, RM',
    texto:
      'Informes psicológicos periciales de daño, competencias parentales, credibilidad del testimonio y estado mental. Declaración como perito.',
    area: 'Forense',
  },
  {
    periodo: '2015 — hoy',
    cargo: 'Psicóloga',
    lugar: 'Centro Psicológico Centenario, Maipú',
    texto:
      'Atención individual, infantil y familiar. Psicodiagnóstico, psicoterapia y orientación a padres, en coordinación con un equipo multidisciplinario.',
    area: 'Terapia',
  },
  {
    periodo: '2012 — 2015',
    cargo: 'Psicóloga',
    lugar: 'CESFAM, Municipalidad de Maipú',
    texto:
      'Salud mental en atención primaria: psicoterapia breve, intervención en crisis y programas de violencia intrafamiliar.',
    area: 'Terapia',
  },
]

export const formacion = {
  titulo: { titulo: 'Psicóloga', inst: 'Universidad de Las Américas (UDLA)', anio: 2012 },
  postitulos: [
    { titulo: 'Diplomado en Psicología Jurídica y Pericia Forense', inst: 'Universidad Andrés Bello', anio: 2019 },
    { titulo: 'Diplomado en Psicoterapia Infanto-Juvenil', inst: 'ADIPA', anio: 2017 },
    { titulo: 'Diplomado en Terapia Cognitivo-Conductual', inst: 'Instituto Virtus', anio: 2016 },
    { titulo: 'Curso de Intervención en Crisis y Primeros Auxilios Psicológicos', inst: 'OPS/OMS Chile', anio: 2022 },
    { titulo: 'Curso de Evaluación de Competencias Parentales', inst: 'ADIPA', anio: 2021 },
    { titulo: 'Seminario Internacional de Psicodiagnóstico', inst: 'Sociedad Chilena de Psicología Clínica', anio: 2020 },
  ],
}

export const motivosConsulta = [
  'Psicoterapia',
  'Psicodiagnóstico',
  'Peritaje judicial',
  'Otro',
]
