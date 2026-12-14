/*
 * Todo el contenido de la página vive aquí.
 * Para cambiar un teléfono, un texto o agregar un curso, edita solo este archivo.
 */

export const contacto = {
  nombre: 'Patricia Santander Pérez',
  titulo: 'Psicóloga Clínica y Perito Judicial',
  acreditacion: 'Acreditada ante Cortes de Apelaciones del país',
  cargoCentro: 'Codirectora de Centro Psicológico Centenario',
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

export const aniosPericial = 6
export const aniosClinica = 11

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
  { valor: `${aniosPericial}`, label: 'años de ejercicio pericial' },
  { valor: `${aniosClinica}`, label: 'años de trayectoria clínica' },
  { valor: '4', label: 'materias: penal, familia, civil y laboral' },
]

export const presentacion =
  'Integro más de una década de experiencia clínica y psicodiagnóstica con 6 años de práctica pericial en tribunales de justicia. Mi trabajo se sustenta en metodologías replicables e instrumentos psicométricos validados internacionalmente, aportando rigor técnico y claridad diagnóstica en causas penales, de familia, civiles y laborales (incluyendo Ley Karin).'

export const credenciales = [
  'Acreditada ante Cortes de Apelaciones del país',
  `${aniosPericial} años de ejercicio pericial`,
  `Codirectora de Centro Psicológico Centenario (${aniosClinica} años de trayectoria clínica)`,
]

export const rasgos = [
  {
    icon: 'ClipboardList',
    titulo: 'Metodologías replicables',
    texto: 'Procedimientos de evaluación explícitos, que otro profesional puede revisar y reproducir.',
  },
  {
    icon: 'Brain',
    titulo: 'Instrumentos validados',
    texto: 'Instrumentos psicométricos validados internacionalmente.',
  },
  {
    icon: 'Scale',
    titulo: 'Rigor técnico',
    texto: 'Informes ajustados estrictamente al objeto pericial de cada causa.',
  },
  {
    icon: 'SearchCheck',
    titulo: 'Claridad diagnóstica',
    texto: 'Conclusiones claras y fundadas, útiles para la toma de decisiones judiciales.',
  },
]

export const peritajes = [
  {
    icon: 'FileText',
    titulo: 'Evaluación psicológica y psicosocial',
    texto:
      'Elaboración de informes periciales de daño y secuelas, evaluación de dinámicas familiares y valoración de riesgo de reincidencia, ajustados estrictamente al objeto pericial de cada causa.',
  },
  {
    icon: 'Brain',
    titulo: 'Psicodiagnóstico especializado',
    texto:
      'Aplicación de baterías clínicas y evaluaciones del neurodesarrollo (acreditación ADOS-2) orientadas a responder requerimientos específicos del ámbito judicial.',
  },
  {
    icon: 'SearchCheck',
    titulo: 'Análisis clínico-forense de antecedentes',
    texto:
      'Revisión técnica de los elementos psicológicos y conductuales presentes en la carpeta investigativa o expediente, entregando una lectura especializada que permita dimensionar las variables psicológicas del caso y orientar la pertinencia de las evaluaciones a solicitar.',
  },
]

export const materias = ['Penal', 'Familia', 'Civil', 'Laboral (incluye Ley Karin)']

export const procesoPeritaje = [
  { titulo: 'Revisión de antecedentes', texto: 'Analizamos la causa, el objeto pericial y los plazos del tribunal.' },
  { titulo: 'Evaluación', texto: 'Entrevistas y aplicación de instrumentos psicométricos validados.' },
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
    texto: 'Evaluación con baterías clínicas y del neurodesarrollo (ADOS-2), con informe escrito.',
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
    cargo: 'Perito psicóloga acreditada',
    lugar: 'Cortes de Apelaciones del país',
    texto: 'Acreditada como perito ante las Cortes de Apelaciones de Chile.',
    area: 'Pericial',
  },
  {
    periodo: '2020 — hoy',
    cargo: 'Perito judicial',
    lugar: 'Tribunales de justicia',
    texto:
      'Informes periciales psicológicos y psicosociales en causas penales, de familia, civiles y laborales (incluida Ley Karin). Declaración como perito en juicio.',
    area: 'Pericial',
  },
  {
    periodo: '2015 — hoy',
    cargo: 'Codirectora y psicóloga clínica',
    lugar: 'Centro Psicológico Centenario, Maipú',
    texto:
      'Dirección del centro y atención clínica individual, infantil y familiar. Psicodiagnóstico y evaluaciones del neurodesarrollo.',
    area: 'Clínica',
  },
]

export const formacion = {
  titulo: { titulo: 'Psicóloga', inst: 'Universidad de Las Américas (UDLA)', anio: 2015 },
  acreditaciones: ['Perito acreditada ante Cortes de Apelaciones del país', 'Acreditación ADOS-2'],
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
  'Evaluación pericial',
  'Análisis de antecedentes',
  'Psicodiagnóstico',
  'Psicoterapia',
  'Otro',
]
