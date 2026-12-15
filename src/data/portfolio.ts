import type { Skill, Project, ExpandableItem, ExperienceItem } from './types'
import aLibraryImg from '../components/img/a-library.webp'
import agrhoundImg from '../components/img/agrhound.webp'
import greendropImg from '../components/img/greendrop.webp'
import stremioImg from '../components/img/stremio.webp'
import zombiesTrackerImg from '../components/img/zombies-tracker.webp'

/* ------------------------------------------------------------------ */
/* REDES — footer (todas) y hero (GitHub y LinkedIn)                   */
/* ------------------------------------------------------------------ */
export const socials = [
  { label: 'GitHub', href: 'https://github.com/DDevjourney' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/cdsp/' },
  { label: 'Email', href: 'mailto:carlosdsp2308@gmail.com' },
]

/** CV en PDF: el archivo va en `public/`, que Vite sirve tal cual desde la raíz. */
export const CV_URL = '/cv-carlos.pdf'

/* ------------------------------------------------------------------ */
/* SKILLS — edita libremente esta lista                                */
/* ------------------------------------------------------------------ */
export const skills: Skill[] = [
  // Frontend
  { name: 'JavaScript', category: 'Frontend' },
  { name: 'TypeScript', category: 'Frontend' },
  { name: 'React', category: 'Frontend' },
  // Backend
  { name: 'PHP', category: 'Backend' },
  { name: 'Node.js', category: 'Backend' },
  { name: 'API Rest', category: 'Backend' },
  // Bases de datos
  { name: 'SQL', category: 'Bases de datos' },
  { name: 'MySQL', category: 'Bases de datos' },
  // Diseño
  { name: 'UX/UI', category: 'Diseño' },
]

/* ------------------------------------------------------------------ */
/* PROYECTOS — placeholder, sustitúyelos por los tuyos                 */
/* ------------------------------------------------------------------ */
export const projects: Project[] = [
  {
    id: '01',
    title: 'A-Library',
    stack: 'Next.js',
    description:
      'Herramienta para amantes de los libros: reseñas y listas.',
    url: 'https://a-library-s9bp.onrender.com/login',
    image: aLibraryImg,
  },
  { 
    id: '02',
    title: 'AGRHound',
    stack: 'JavaScript, HTML, CSS',
    description:
      'Landing page corporativa sobre aplicación de robótica en el campo.',
    url: 'https://observatorioagroalimentario.com/proyectos/GOS/agrhound/',
    image: agrhoundImg,
  },
    {
    id: '03',
    title: 'Greendrop',
    stack: 'JavaScript, HTML, CSS',
    description:
      'Landing page corporativa sobre un proyecto de sostenibilidad.',
    url: 'https://observatorioagroalimentario.com/proyectos/GOS/greendrop/',
    image: greendropImg,
  },
     {id: '04',
    title: 'Stremio',
    stack: 'React + Typescript',
    description:
      'Landing page, centrada en la conversión, que promociona Stremio, creada como ejercicio de diseño front-end.',
    url: 'https://ddevjourney.github.io/stremio-pw/',
    image: stremioImg,
  },
  {
    id: '05',
    title: 'Zombies Tracker',
    stack: 'React + TypeScript + Supabase',
    description:
      'App web instalable (PWA) para registrar mis récords de rondas en los mapas de zombies de Black Ops 1 y 2, con ranking y estadísticas.',
    url: 'https://github.com/DDevjourney/zombies-tracker',
    image: zombiesTrackerImg,
  },
]

/* ------------------------------------------------------------------ */
/* EXPERIENCIA — placeholder                                           */
/* ------------------------------------------------------------------ */
export const experience: ExperienceItem[] = [
  {
    id: 'exp-4',
    title: 'C-System',
    subtitle: 'Desarrollador Full Stack',
    period: '2026 - Actualidad',
    highlights: [
      'Desarrollo, mantenimiento y soporte técnico de CRM y ERP.',
      'Implementación de nuevas funcionalidades e integración de APIs.',
      'Trabajo con bases de datos relacionales en un entorno de equipo.',
    ],
  },
  {
    id: 'exp-1',
    title: 'Bittacora',
    subtitle: 'Desarrollador Web',
    period: '2026',
    highlights: [
      'Desarrollo y mantenimiento de aplicaciones web con React, JavaScript, TypeScript, PHP y Laravel.',
      'Implementación de nuevas funcionalidades e integración de APIs.',
      'Trabajo con bases de datos relacionales en un entorno de equipo.',
    ],
  },
  {
    id: 'exp-2',
    title: 'Decathlon',
    subtitle: 'Vendedor deportivo',
    period: '2023 — 2025',
    highlights: [
      'Lideré la iniciativa con una progresión del 47%, coordinando con colaboradores de cada sección.',
      'Formé al personal y resolví incidencias operativas.',
      'Centralicé herramientas en Google Sites y automaticé la gestión de reservas e inventario con Google Sheets.',
    ],
  },
  {
    id: 'exp-3',
    title: 'Academia de oposiciones',
    subtitle: 'Community Manager',
    period: '2021 - 2022',
    highlights: [
      'Creé y administré el servidor de Discord oficial.',
      'Diseñé publicaciones para redes sociales con Gimp, Canva y Meta Business Suite.',
      'Desarrollé estrategias de comunicación analizando KPIs para apoyar la toma de decisiones.',
    ],
  },
]

/* ------------------------------------------------------------------ */
/* ESTUDIOS — placeholder                                              */
/* ------------------------------------------------------------------ */
/** Titulaciones principales: timeline vertical de la sección Estudios. */
export const education: ExpandableItem[] = [
  {
    id: 'edu-2',
    title: 'CFGS Desarrollo de Aplicaciones Web',
    subtitle: 'Formación Profesional en Ilerna',
    period: '2024 — 2026',
    description:
      'Formación especializada en desarrollo web front-end y back-end: PHP, Laravel, bases de datos, JavaScript, despliegue y metodologías de desarrollo de software.',
  },
  {
    id: 'edu-4',
    title: 'Grado en Derecho',
    subtitle: 'Grado universitario en Universidad de Extremadura',
    period: '2015 — 2021',
    description:
      'En mi formación en Derecho, desarrollé habilidades como análisis crítico, razonamiento lógico y resolución de conflictos. Estos conocimientos, junto con mi curiosidad en áreas como economía y política, me dieron una visión integral que aplico en todas mis experiencias profesionales.',
  },
]

/** Cursos y certificados complementarios: fila de chips al final de Estudios. */
export const certifications: ExpandableItem[] = [
  {
    id: 'edu-1',
    title: 'MOOC en Ciberseguridad',
    subtitle: 'Curso de especialización en Universidad de Málaga',
    period: '2025 - 2026',
    description:
      'La formación abarca los principales ámbitos de la ciberseguridad, desde los fundamentos hasta las tecnologías más avanzadas. Incluye criptografía aplicada, seguridad en redes, protección de sistemas y programación segura, junto con áreas humanas como la ingeniería social y la privacidad. También aborda temas especializados como seguridad de hardware y sistemas , el análisis de malware, la computación post-cuántica y el diseño de soluciones seguras basadas en blockchain e inteligencia artificial, fomentando una visión integral de la protección digital.',
  },
  {
    id: 'edu-3',
    title: 'Certificado de Inglés B2',
    subtitle: 'Curso de idioma en Universidad de Cambridge',
    period: '2022',
    description:
      'Nivel intermedio-alto reconocido internacionalmente, que acredita competencia sólida en comprensión oral y escrita, expresión fluida en contextos académicos y profesionales, y dominio gramatical avanzado.',
  },
]
