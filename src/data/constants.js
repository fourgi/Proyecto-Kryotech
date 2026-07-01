/**
 * ============================================
 * KRYOTECH — Contenido editable
 * ============================================
 * Modifica este archivo para cambiar textos,
 * números de contacto, URLs, etc.
 */

export const COMPANY = {
  name: 'KRYOTECH',
  tagline: 'Soluciones en Refrigeración Industrial',
  description:
    'Expertos en refrigeración industrial, climatización, ingeniería, montaje, mantención, servicio técnico, automatización y controles.',
  email: 'contacto@kryotech.cl',
  phone: '+56 9 XXXX XXXX',
  whatsappNumber: import.meta.env.VITE_WHATSAPP_NUMBER || '+56 9 1234 5678',
  address: 'Santiago, Chile',
  copyright: `© ${new Date().getFullYear()} KRYOTECH. Todos los derechos reservados.`,
}

export const HERO = {
  title: 'Ingeniería en Refrigeración',
  subtitle:
    'Soluciones industriales en climatización, refrigeración, automatización y servicios de ingeniería para empresas que exigen calidad y confianza.',
  ctaPrimary: 'Solicitar Cotización',
  ctaSecondary: 'Nuestros Servicios',
}

export const ABOUT = {
  title: 'Sobre Nosotros',
  subtitle:
    'Conoce más sobre KRYOTECH y nuestra trayectoria en el rubro industrial.',
  paragraphs: [
    'En KRYOTECH somos especialistas en refrigeración industrial, climatización e ingeniería. Con más de 10 años de experiencia, brindamos soluciones integrales para cámaras de frío, sistemas de climatización, montajes industriales y automatización de procesos.',
    'Nuestro equipo de ingenieros y técnicos altamente capacitados garantiza la excelencia en cada proyecto, desde el diseño hasta la puesta en marcha, asegurando eficiencia energética, confiabilidad y el más alto estándar de calidad.',
  ],
  stats: [
    { value: '+10', label: 'Años de Experiencia' },
    { value: '+200', label: 'Proyectos Realizados' },
    { value: '100%', label: 'Cobertura Nacional' },
    { value: '24/7', label: 'Atención Personalizada' },
  ],
}

export const SERVICES = [
  {
    icon: 'FaIndustry',
    title: 'Refrigeración Industrial',
    description:
      'Diseño, instalación y mantención de sistemas de refrigeración para la industria alimenticia, química y farmacéutica.',
  },
  {
    icon: 'FaSnowflake',
    title: 'Cámaras de Frío',
    description:
      'Fabricación e instalación de cámaras de conservación, congelación y túneles de enfriamiento a medida.',
  },
  {
    icon: 'FaTools',
    title: 'Mantención Preventiva',
    description:
      'Planes de mantención programada para asegurar la continuidad operativa y prolongar la vida útil de sus equipos.',
  },
  {
    icon: 'FaWrench',
    title: 'Mantención Correctiva',
    description:
      'Servicio técnico de emergencia con respuesta rápida para minimizar tiempos de detención no planificados.',
  },
  {
    icon: 'FaWind',
    title: 'Climatización',
    description:
      'Sistemas de climatización y ventilación para espacios comerciales, industriales y centros de datos.',
  },
  {
    icon: 'FaRobot',
    title: 'Automatización',
    description:
      'Automatización de procesos industriales, control de temperatura, SCADA y sistemas de monitoreo remoto.',
  },
  {
    icon: 'FaHeadset',
    title: 'Servicio Técnico',
    description:
      'Asistencia técnica especializada en terreno para equipos de refrigeración, climatización y sistemas eléctricos.',
  },
  {
    icon: 'FaProjectDiagram',
    title: 'Proyectos de Ingeniería',
    description:
      'Desarrollo de proyectos llave en mano: ingeniería de detalle, montaje, puesta en marcha y documentación técnica.',
  },
]

export const CONTACT = {
  title: 'Contáctenos',
  subtitle:
    'Déjenos su consulta y nuestro equipo le responderá a la brevedad.',
  fields: {
    name: 'Nombre',
    company: 'Empresa',
    email: 'Correo Electrónico',
    phone: 'Teléfono',
    message: 'Mensaje',
  },
  button: 'Enviar Consulta',
  buttonSending: 'Enviando...',
  successMessage: '¡Mensaje enviado con éxito! Nos pondremos en contacto pronto.',
  errorMessage: 'Ocurrió un error al enviar el mensaje. Intente nuevamente.',
}

export const EMAILJS = {
  serviceId: import.meta.env.VITE_EMAILJS_SERVICE_ID || 'your_service_id',
  templateId: import.meta.env.VITE_EMAILJS_TEMPLATE_ID || 'your_template_id',
  publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY || 'your_public_key',
}

export const NAV_LINKS = [
  { label: 'Inicio', href: '#hero' },
  { label: 'Nosotros', href: '#about' },
  { label: 'Servicios', href: '#services' },
]
