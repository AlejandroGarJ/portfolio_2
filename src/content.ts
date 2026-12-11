// All portfolio copy lives here, in Spanish and English.
// The chat function also builds its system prompt from this file, so the
// avatar can only talk about what is written here.

export type Lang = 'es' | 'en'
export type SectionId = 'about' | 'experience' | 'education' | 'projects'

export interface Project {
  name: string
  tagline: Record<Lang, string>
  description: Record<Lang, string>
  stack: string[]
  demo?: string
  repo?: string
  package?: string
}

export interface Job {
  role: Record<Lang, string>
  company: string
  period: Record<Lang, string>
  place: Record<Lang, string>
  /** One or two lines, CV style: what's shown on the corkboard. */
  summary: Record<Lang, string>
  /** Projects inside the job: each gets its own note on the corkboard. */
  projects?: { name: string; period: Record<Lang, string>; summary: Record<Lang, string> }[]
  points: Record<Lang, string[]>
}

export interface Study {
  title: Record<Lang, string>
  school: string
  period: Record<Lang, string>
}

export const profile = {
  name: 'Alejandro García Jiménez',
  shortName: 'Alejandro',
  title: {
    es: 'Software Engineer · IA aplicada · Angular · Python',
    en: 'Software Engineer · Applied AI · Angular · Python',
  },
  location: { es: 'Madrid, España', en: 'Madrid, Spain' },
  email: 'alejgarciaj@gmail.com',
  /** Face photo for the simple view (public/foto.jpg). Initials show until it exists. */
  photo: '/foto.jpg',
  initials: 'AG',
  github: 'https://github.com/AlejandroGarJ',
  linkedin: 'https://www.linkedin.com/in/alejandro-garc%C3%ADa-jim%C3%A9nez-80550a299',
}

export const about: Record<Lang, string[]> = {
  es: [
    'Soy desarrollador de software en Madrid. Llevo más de dos años construyendo aplicaciones web enterprise con Angular, TypeScript, NestJS, Java EE y bases de datos SQL y NoSQL.',
    'Me interesa sobre todo la IA aplicada: trabajo a diario con LLMs mediante desarrollo spec-driven (la especificación manda y Claude genera, revisa y valida código y tests contra ella) y en el trabajo desarrollo Arbomap, una app de gestión urbana que incluye un asistente que convierte lenguaje natural en consultas a base de datos.',
    'Fuera del código juego al rugby: fui deportista de alto rendimiento en el programa de la Comunidad de Madrid y subcampeón de España. De ahí sale uno de mis proyectos, un RAG sobre el reglamento.',
  ],
  en: [
    "I'm a software developer based in Madrid. For over two years I've been building enterprise web applications with Angular, TypeScript, NestJS, Java EE and SQL/NoSQL databases.",
    "Applied AI is what drives me: I work with LLMs every day through spec-driven development (the spec is the source of truth and Claude generates, reviews and validates code and tests against it), and at work I build Arbomap, an urban management app that includes an assistant turning natural language into database queries.",
    "Away from the keyboard I play rugby: I was a high-performance athlete in the Community of Madrid programme and a Spanish national runner-up. That's where one of my projects comes from, a RAG over the Laws of the Game.",
  ],
}

export const experience: Job[] = [
  {
    role: { es: 'Software Engineer', en: 'Software Engineer' },
    company: 'Automática Intelligence',
    period: { es: 'Dic 2024 – actualidad', en: 'Dec 2024 – present' },
    place: { es: 'Remoto', en: 'Remote' },
    summary: {
      es: 'Ingeniería de software de Arbomap, una app de gestión urbana: Angular, NestJS y datos geoespaciales con ArcGIS, incluido su asistente con IA que pasa lenguaje natural a SQL. Antes, en Telefónica Seguros, migré una app enterprise de AngularJS a Angular.',
      en: 'Software engineering on Arbomap, an urban management app: Angular, NestJS and geospatial data with ArcGIS, including its AI assistant that turns natural language into SQL. Before that, at Telefónica Seguros, I migrated an enterprise app from AngularJS to Angular.',
    },
    projects: [
      {
        name: 'Arbomap (Tecnigral)',
        period: { es: 'Mar 2025 – actualidad', en: 'Mar 2025 – present' },
        summary: {
          es: 'Ingeniería de software de Arbomap, una app de gestión urbana: funcionalidades de principio a fin en Angular, NestJS + MongoDB y datos geoespaciales con ArcGIS, incluido su asistente con IA que pasa lenguaje natural a SQL.',
          en: 'Software engineering on Arbomap, an urban management app: end-to-end features with Angular, NestJS + MongoDB and geospatial data with ArcGIS, including its AI assistant that turns natural language into SQL.',
        },
      },
      {
        name: 'Telefónica Seguros',
        period: { es: 'Dic 2024 – mar 2025', en: 'Dec 2024 – Mar 2025' },
        summary: {
          es: 'Migré por iniciativa propia el núcleo de una aplicación enterprise crítica de AngularJS a Angular moderno, eliminando deuda técnica. Servicios en Java EE y SQL.',
          en: 'On my own initiative, migrated the core of a business-critical enterprise app from AngularJS to modern Angular, removing technical debt. Java EE and SQL services.',
        },
      },
    ],
    points: {
      es: [
        'Ingeniería de software en Arbomap (cliente: Tecnigral), una aplicación de gestión urbana. Desarrollo funcionalidades de principio a fin en Angular y TypeScript, con backend NestJS + MongoDB y datos geoespaciales con ArcGIS.',
        'El asistente conversacional con IA de Arbomap, que traduce lenguaje natural a consultas de base de datos (NL-to-SQL), es una parte del producto en la que también participo.',
        'Desarrollo spec-driven con IA: uso Claude para generar, revisar y validar código y tests contra la especificación.',
        'Interfaces complejas: visualización de datos y formularios dinámicos de evaluación de riesgos. CI/CD, Git y Docker.',
        'Antes, en Telefónica Seguros (aplicación enterprise crítica), migré por iniciativa propia su núcleo de AngularJS a Angular moderno, eliminando deuda técnica heredada. Servicios en Java EE y SQL.',
      ],
      en: [
        "Software engineering on Arbomap (client: Tecnigral), an urban management application. I build features end to end in Angular and TypeScript, with a NestJS + MongoDB backend and geospatial data using ArcGIS.",
        "Arbomap's AI conversational assistant, which translates natural language into database queries (NL-to-SQL), is one part of the product that I also work on.",
        'AI spec-driven development: I use Claude to generate, review and validate code and tests against the specification.',
        'Complex UIs: data visualisation and dynamic risk-assessment forms. CI/CD, Git and Docker.',
        'Before that, at Telefónica Seguros (a business-critical enterprise app), I migrated its core from AngularJS to modern Angular on my own initiative, removing legacy technical debt. Java EE and SQL services.',
      ],
    },
  },
  {
    role: { es: 'Desarrollador Frontend (prácticas)', en: 'Frontend Developer (internship)' },
    company: 'Ezzing Solar',
    period: { es: 'Abr 2024 – Jun 2024', en: 'Apr 2024 – Jun 2024' },
    place: { es: 'Madrid (híbrido)', en: 'Madrid (hybrid)' },
    summary: {
      es: 'Funcionalidades en producción del producto principal con Angular, Redux y GraphQL. Contribuí a reducir los tiempos de carga un 25 %.',
      en: 'Production features for the core product with Angular, Redux and GraphQL. Helped cut load times by 25%.',
    },
    points: {
      es: [
        'Funcionalidades en producción en el producto principal con Angular, Redux, GraphQL, Pug y SASS.',
        'Contribuí a mejorar la eficiencia de desarrollo un 30 % y a reducir los tiempos de carga un 25 %.',
      ],
      en: [
        "Shipped production features for the company's core product with Angular, Redux, GraphQL, Pug and SASS.",
        'Helped improve development efficiency by 30% and cut load times by 25%.',
      ],
    },
  },
]

export const education: Study[] = [
  {
    title: { es: 'Grado en Ingeniería Informática (en curso)', en: 'BSc in Computer Engineering (in progress)' },
    school: 'Universidad de Burgos (online)',
    period: { es: 'Sep 2025 – actualidad', en: 'Sep 2025 – present' },
  },
  {
    title: { es: 'CFGS Desarrollo de Aplicaciones Web (DAW)', en: 'Advanced Vocational Diploma in Web Development (DAW)' },
    school: 'IES Ciudad Escolar, Madrid',
    period: { es: '2022 – 2024', en: '2022 – 2024' },
  },
  {
    title: { es: 'Inglés B2 — Cambridge B2 First', en: 'English B2 — Cambridge B2 First' },
    school: 'Cambridge English',
    period: { es: 'Certificado', en: 'Certified' },
  },
]

export const skills: Record<string, string[]> = {
  AI: ['LLMs', 'Agents / tool use', 'RAG', 'Embeddings · pgvector', 'LLM evals', 'Claude', 'Groq', 'Ollama'],
  Frontend: ['Angular', 'TypeScript', 'React', 'Three.js', 'Redux', 'GraphQL', 'SASS'],
  Backend: ['Python · FastAPI', 'Node.js · NestJS', 'Java EE', 'Spring Boot', 'REST'],
  Data: ['PostgreSQL', 'MongoDB', 'Supabase', 'ArcGIS (GIS)'],
  Tools: ['Git', 'Docker', 'CI/CD · GitHub Actions', 'Jest', 'pytest', 'Scrum'],
}

export const projects: Project[] = [
  {
    name: 'nl2sql-agent',
    tagline: {
      es: 'Pregunta en lenguaje natural, responde con SQL seguro',
      en: 'Ask in plain language, get answers via safe SQL',
    },
    description: {
      es: 'Agente LLM con tool use que consulta PostgreSQL. El SQL pasa por un guard con sqlglot y se ejecuta con un rol de solo lectura, timeout y LIMIT. Evaluación propia en CI: 37 preguntas y 15 ataques de prompt injection.',
      en: 'LLM agent with tool use that queries PostgreSQL. Generated SQL goes through a sqlglot guard and runs under a read-only role with timeout and LIMIT. Own eval suite in CI: 37 questions and 15 prompt-injection attacks.',
    },
    stack: ['Python', 'FastAPI', 'PostgreSQL', 'sqlglot', 'Claude / Groq / Ollama', 'Angular', 'Docker'],
    demo: 'https://nl2sql-agent-p7kr.onrender.com/',
    repo: 'https://github.com/AlejandroGarJ/nl2sql-agent',
  },
  {
    name: 'rugby-laws-rag',
    tagline: {
      es: 'RAG sobre el reglamento oficial de rugby, con citas',
      en: 'RAG over the official rugby Laws of the Game, with citations',
    },
    description: {
      es: 'Búsqueda híbrida (vectores + texto completo fusionados con RRF) sobre pgvector, embeddings multilingües y reescritura de la pregunta para que funcione igual en español. Benchmark de recuperación y de respuestas: Hit@5 del 88 %.',
      en: 'Hybrid search (vector + full text fused with RRF) on pgvector, multilingual embeddings and query rewriting so Spanish questions work as well as English ones. Retrieval and answer benchmarks: 88% Hit@5.',
    },
    stack: ['Python', 'FastAPI', 'pgvector', 'fastembed', 'Groq', 'Angular'],
    demo: 'https://rugby-laws-rag.onrender.com/',
    repo: 'https://github.com/AlejandroGarJ/rugby-laws-rag',
  },
  {
    name: 'diario-macros',
    tagline: {
      es: 'Diario de dieta con cálculo de macros por IA',
      en: 'Diet diary with AI macro calculation',
    },
    description: {
      es: 'Describe o fotografía tu comida: el LLM extrae alimentos y gramos, se buscan en la base USDA con BM25 y el código calcula los macros, en lugar de dejar que el modelo se los invente. Eval con 40 comidas reales.',
      en: 'Describe or photograph your meal: the LLM extracts foods and grams, they are looked up in the USDA database with BM25 and the code computes the macros instead of letting the model make them up. Eval with 40 real meals.',
    },
    stack: ['JavaScript', 'Netlify Functions', 'Supabase', 'BM25', 'Groq'],
    demo: 'https://diario-macros-ag.netlify.app',
    repo: 'https://github.com/AlejandroGarJ/diario-macros',
  },
  {
    name: 'json-i18n-gt',
    tagline: {
      es: 'Paquete npm open source para traducir ficheros i18n',
      en: 'Open-source npm package to translate i18n files',
    },
    description: {
      es: 'Automatiza la traducción de ficheros JSON de internacionalización usando Google Translate con Puppeteer. Más de 200 descargas.',
      en: 'Automates translation of JSON i18n files using Google Translate through Puppeteer. 200+ downloads.',
    },
    stack: ['Node.js', 'Puppeteer'],
    package: 'https://www.npmjs.com/package/json-i18n-gt',
  },
]

export const ui = {
  es: {
    sections: { about: 'Sobre mí', experience: 'Experiencia', education: 'Formación', projects: 'Proyectos' },
    chat: 'Pregúntale al loro',
    hint: 'Haz clic en los objetos de la habitación',
    simple: 'Vista simple',
    view3d: 'Ver en 3D',
    close: 'Cerrar',
    demo: 'Demo',
    code: 'Código',
    package: 'npm',
    loading: 'Montando la habitación…',
    chatTitle: 'Pregúntale a Byte, el loro',
    chatIntro: '¡Croac! Soy Byte. Solo repito lo que Alejandro me ha enseñado sobre él: su experiencia, sus proyectos, su stack… ¿Qué quieres saber?',
    chatPlaceholder: 'Escribe tu pregunta…',
    chatSend: 'Enviar',
    chatError: 'Ahora mismo no puedo responder. Prueba en un rato o escríbeme por LinkedIn.',
    chatNote: 'Byte es un LLM que responde solo con el contenido de este portfolio. Puede equivocarse.',
    suggestions: ['¿Qué experiencia tiene con IA?', '¿Cómo funciona su RAG de rugby?', '¿Qué stack usa?'],
    contact: 'Contacto',
    skills: 'Stack',
    webglMissing: 'Tu navegador no soporta WebGL, así que te muestro la vista simple.',
    back: 'Volver a la habitación',
    opening: 'Cargando…',
    details: 'Ver más',
    backToList: '← Proyectos',
    projectsPath: '~/proyectos',
    parrotName: 'Byte, el loro',
  },
  en: {
    sections: { about: 'About me', experience: 'Experience', education: 'Education', projects: 'Projects' },
    chat: 'Ask the parrot',
    hint: 'Click the objects in the room',
    simple: 'Simple view',
    view3d: 'View in 3D',
    close: 'Close',
    demo: 'Demo',
    code: 'Code',
    package: 'npm',
    loading: 'Setting up the room…',
    chatTitle: 'Ask Byte the parrot',
    chatIntro: "Squawk! I'm Byte. I only repeat what Alejandro taught me about himself: his experience, projects, stack… What do you want to know?",
    chatPlaceholder: 'Type your question…',
    chatSend: 'Send',
    chatError: "I can't answer right now. Try again later or reach out on LinkedIn.",
    chatNote: 'Byte is an LLM that answers only from this portfolio. It can make mistakes.',
    suggestions: ['What AI experience does he have?', 'How does his rugby RAG work?', 'What is his stack?'],
    contact: 'Contact',
    skills: 'Stack',
    webglMissing: "Your browser doesn't support WebGL, so here's the simple view.",
    back: 'Back to the room',
    opening: 'Loading…',
    details: 'More',
    backToList: '← Projects',
    projectsPath: '~/projects',
    parrotName: 'Byte the parrot',
  },
}
