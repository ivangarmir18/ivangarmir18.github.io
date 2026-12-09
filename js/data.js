/* ==========================================================================
   Bilingual Portfolio Data (ES / EN) — Ivan Garcia Miranda
   Clean, factual, scannable copy with zero hype.
   ========================================================================== */

window.PORTFOLIO_DATA = {
  profile: {
    name: 'Iván García Miranda',
    shortName: 'Iván García',
    initials: 'IG',
    email: 'ivangarmir18@gmail.com',
    github: 'https://github.com/ivangarmir18',
    linkedin: 'https://www.linkedin.com/in/ivangarmir/',
    cvPath: 'assets/cv-ivan-garcia-miranda.pdf',
    photoPath: 'assets/photo-valencia.jpg',
    photoBwPath: 'assets/photo-bw.jpg',
    location: {
      es: 'Valencia, España',
      en: 'Valencia, Spain'
    }
  },

  nav: {
    es: {
      home: 'Inicio',
      about: 'Sobre mí',
      projects: 'Proyectos',
      education: 'Educación',
      contact: 'Contacto'
    },
    en: {
      home: 'Home',
      about: 'About',
      projects: 'Projects',
      education: 'Education',
      contact: 'Contact'
    }
  },

  footer: {
    es: 'Valencia, España',
    en: 'Valencia, Spain'
  },

  home: {
    es: {
      kicker: 'Valencia · 20 años',
      titlePrefix: '¡Hey! Aquí',
      titleName: 'Iván',
      aliases: ['IvanGarMir', 'admin', 'user', 'yo', 'guest'],
      subtitle:
        'Estudiante de Tecnología Digital y Multimedia en la UPV. Me gusta liderar proyectos, aterrizar ideas abstractas y convertirlas en herramientas reales con Python e IA.',
      ctaProjects: 'Proyectos',
      ctaAbout: 'Sobre mí',
      ctaEducation: 'Educación',
      ctaCv: 'CV (PDF)',
      featuredTitle: 'Proyectos principales',
      featuredSub: 'Algunos de los proyectos que uso en mi día a día o en los que estoy trabajando ahora.',
      featuredLink: 'Ver los 9 proyectos'
    },
    en: {
      kicker: 'Valencia · 20 y/o',
      titlePrefix: 'Hey! This is',
      titleName: 'Iván',
      aliases: ['IvanGarMir', 'admin', 'user', 'me', 'guest'],
      subtitle:
        'Digital & Multimedia Technology student at UPV. I enjoy leading projects, taking abstract ideas, and turning them into working Python and AI tools.',
      ctaProjects: 'Projects',
      ctaAbout: 'About me',
      ctaEducation: 'Education',
      ctaCv: 'CV (PDF)',
      featuredTitle: 'Featured projects',
      featuredSub: 'A few of the tools I use day to day and the research I am currently building.',
      featuredLink: 'View all 9 projects'
    }
  },

  about: {
    es: {
      eyebrow: 'Sobre mí',
      title: 'Un poco sobre mí',
      lead: 'De Benetússer (Valencia), 20 años y en 3º de Tecnología Digital y Multimedia en la UPV. Directo, práctico y muy enfocado a producto.',
      whoTitle: 'Cómo trabajo y lidero',
      whoP1:
        'Mi punto fuerte es coger ideas abstractas —mías o de compañeros— y bajarlas a tierra hasta convertirlas en algo tangible que funciona de verdad. Me gusta liderar proyectos, coordinar equipos y mejorar herramientas que ya existen para hacerlas mucho más útiles.',
      whoP2:
        'Suelo tener bastante visión de producto porque casi todo lo que construyo nace de una necesidad real mía. Antes de picar código me gusta haber probado otras soluciones y saber exactamente qué quiero resolver.',
      futureTitle: 'Hacia dónde voy',
      futureP1:
        'Al acabar el grado quiero cursar el máster MUIARFID en la UPV (Inteligencia Artificial, Reconocimiento de Formas e Imagen Digital). Por eso empecé el TFG sobre detección forense de deepfakes de audio con bastante antelación, para experimentar con rigor y sin prisas.',
      futureP2:
        'Ahora mismo busco prácticas curriculares o extracurriculares (verano o 4º de carrera) en un equipo donde aportar con Python, datos o Machine Learning.',
      aiTitle: 'Uso de la IA',
      aiP1:
        'Utilizo herramientas de IA para prototipar rápido y quitar código repetitivo, encargándome yo de la arquitectura, el enfoque de producto y la validación.',
      aiP2:
        'En el TFG soy mucho más estricto: cada métrica acústica y cada experimento tienen que estar justificados con datos y ser 100% defendibles.',
      personalTitle: 'Fuera del PC',
      personalP1:
        'He crecido toda la vida en Benetússer. Soy bastante sociable y directo: no tengo problema en hablar claro, defender mis ideas o explicar un proyecto desde cero.',
      personalP2:
        'Cuando no estoy programando ni en la uni, me gusta cocinar, cuidarme e ir al gimnasio (de ahí nació mi Calculadora de Macros, que uso todos los días).',
      skillsTitle: 'Stack técnico e idiomas',
      skillsRows: [
        { label: 'Lenguajes', items: ['Python', 'SQL (PostgreSQL / SQLite)', 'HTML / CSS / JavaScript', 'Bash', 'Java (base)'] },
        { label: 'IA, ML y Audio', items: ['PyTorch', 'SpeechBrain', 'Whisper / GPU Serverless', 'Google Gemini API', 'DSP (LFCC / MFCC / Praat)'] },
        { label: 'Datos y Web', items: ['Pandas', 'NumPy', 'BeautifulSoup', 'Selenium', 'Flask', 'FastAPI', 'Vercel / Render'] },
        { label: 'Multimedia y Flujo', items: ['Git / GitHub', 'DaVinci Resolve', 'Unity', 'Blender'] },
        { label: 'Idiomas', items: ['Castellano (Nativo)', 'Valenciano (C1 Oficial)', 'Inglés (B2 CertAcles)', 'Francés (A2 Oficial)'] }
      ]
    },
    en: {
      eyebrow: 'About',
      title: 'About me',
      lead: 'From Benetússer (Valencia), 20 years old, 3rd year in Digital & Multimedia Technology at UPV. Direct, practical, and product-minded.',
      whoTitle: 'How I work and lead',
      whoP1:
        'My main strength is taking abstract ideas — my own or from teammates — and turning them into concrete, useful products. I enjoy leading projects, coordinating work, and improving existing tools so they actually solve a problem well.',
      whoP2:
        'I care a lot about product vision because most of what I build starts from something I need myself. I like trying existing alternatives first so every feature has a clear purpose.',
      futureTitle: 'Where I am heading',
      futureP1:
        'After my degree I plan to study the MUIARFID Master at UPV (AI, Pattern Recognition and Digital Imaging). That is why I kicked off my audio deepfake detection thesis well ahead of schedule, leaving room for proper experimentation.',
      futureP2:
        'I am currently looking for a summer or 4th-year internship where I can contribute with Python, data workflows, or Machine Learning.',
      aiTitle: 'Working with AI',
      aiP1:
        'I use AI tools to prototype fast and remove repetitive boilerplate while owning the architecture, product decisions, and testing.',
      aiP2:
        'For research work like my thesis I stay strict: every acoustic feature and experiment must be backed by real metrics and fully defensible.',
      personalTitle: 'Outside the screen',
      personalP1:
        'I grew up in Benetússer. I am sociable and straightforward — I enjoy discussing ideas openly and communicating clearly inside a team.',
      personalP2:
        'Outside university and coding, I enjoy cooking, taking care of myself, and going to the gym (which is literally why I built my daily Macros Calculator).',
      skillsTitle: 'Technical stack & languages',
      skillsRows: [
        { label: 'Languages', items: ['Python', 'SQL (PostgreSQL / SQLite)', 'HTML / CSS / JavaScript', 'Bash', 'Java (fundamentals)'] },
        { label: 'AI, ML & Audio', items: ['PyTorch', 'SpeechBrain', 'Whisper / Serverless GPU', 'Google Gemini API', 'DSP (LFCC / MFCC / Praat)'] },
        { label: 'Data & Web', items: ['Pandas', 'NumPy', 'BeautifulSoup', 'Selenium', 'Flask', 'FastAPI', 'Vercel / Render'] },
        { label: 'Multimedia & Ops', items: ['Git / GitHub', 'DaVinci Resolve', 'Unity', 'Blender'] },
        { label: 'Spoken Languages', items: ['Spanish (Native)', 'Valencian (C1 Official)', 'English (B2 CertAcles)', 'French (A2 Official)'] }
      ]
    }
  },

  projectsPage: {
    es: {
      eyebrow: 'Selección curada',
      title: 'Proyectos',
      lead: 'Selección de los 9 proyectos que mejor representan cómo trabajo: producto en producción, investigación temprana para el TFG, herramientas de uso diario y pipelines de datos.',
      filters: [
        { key: 'all', label: 'Todos (9)' },
        { key: 'ml', label: 'IA y ML' },
        { key: 'product', label: 'Producto y Web' },
        { key: 'data', label: 'Datos y ETL' }
      ],
      readCase: 'Ver detalle',
      live: 'Web',
      code: 'Código',
      privateLabel: 'Repo privado'
    },
    en: {
      eyebrow: 'Curated selection',
      title: 'Projects',
      lead: 'A curated set of 9 projects representing how I work: shipped software, early thesis research, daily personal tools, and data pipelines.',
      filters: [
        { key: 'all', label: 'All (9)' },
        { key: 'ml', label: 'AI & ML' },
        { key: 'product', label: 'Product & Web' },
        { key: 'data', label: 'Data & ETL' }
      ],
      readCase: 'Case study',
      live: 'Live',
      code: 'Code',
      privateLabel: 'Private repo'
    }
  },

  caseLabels: {
    es: {
      back: 'Volver a proyectos',
      problem: 'El problema y el contexto',
      solution: 'Cómo funciona y arquitectura',
      aiNote: 'Rol de la IA y enfoque técnico',
      lessons: 'Qué aporta y aprendizajes',
      stack: 'Tecnologías',
      openLive: 'Abrir web en vivo',
      openRepo: 'Ver repositorio en GitHub',
      privateBadge: 'Repositorio privado (en desarrollo)',
      prev: 'Proyecto anterior',
      next: 'Siguiente proyecto'
    },
    en: {
      back: 'Back to projects',
      problem: 'Problem & context',
      solution: 'How it works & architecture',
      aiNote: 'AI role & engineering approach',
      lessons: 'Impact & key takeaways',
      stack: 'Tech stack',
      openLive: 'Open live site',
      openRepo: 'View on GitHub',
      privateBadge: 'Private repository (in progress)',
      prev: 'Previous project',
      next: 'Next project'
    }
  },

  projects: [
    {
      id: 'echoscribe',
      featured: true,
      category: 'product',
      categories: ['product', 'ml'],
      year: '2026',
      tone: 'cat-product',
      liveUrl: 'https://www.echoscribe.es',
      repoUrl: 'https://github.com/ivangarmir18/EchoScribe',
      image: 'assets/echoscribe-dashboard.png',
      stack: ['Python', 'Whisper', 'NVIDIA L4 Serverless', 'LLM', 'PyWebView', 'Supabase', 'Vercel'],
      es: {
        badge: 'Proyecto insignia',
        title: 'EchoScribe AI Studio',
        summary: 'Aplicación de escritorio para Windows y plataforma web para transcripción rápida con Whisper en GPU cloud, resúmenes con IA y subtítulos SRT listos para editar vídeo.',
        metric: 'Producto en producción · echoscribe.es · GPU serverless NVIDIA L4',
        imageCaption: 'Panel principal de EchoScribe AI Studio para Windows.',
        metrics: [
          { value: '140x RTF', label: 'Velocidad de transcripción en GPU L4' },
          { value: 'v1.4+', label: 'Instalador Windows publicado y verificado' },
          { value: 'Uso real', label: 'Web propia, usuarios y uso personal' }
        ],
        problem:
          'Transcribir vídeos largos y generar subtítulos limpios para editores como DaVinci Resolve, Premiere o CapCut suele requerir combinar varias herramientas lentas o caras. Quería una sola app rápida para Windows que yo mismo pudiera usar a diario.',
        architecture: [
          'Cliente de escritorio para Windows (Python + interfaz web moderna en PyWebView) con modo oscuro y claro.',
          'Ingesta directa de archivos locales o enlaces multimedia (MP3/MP4) y procesamiento de audio con FFmpeg.',
          'Transcripción en la nube sobre GPU serverless NVIDIA L4 con salvaguardas anti-alucinación y formateo inteligente de .SRT.',
          'Módulo de análisis contextual con LLM para sacar resúmenes, titulares y notas sin salir de la aplicación.',
          'Web oficial propia (echoscribe.es) desplegada en Vercel con gestión de cuentas en Supabase y descargas.'
        ],
        aiRole:
          'EchoScribe integra IA tanto en el producto (Whisper + LLMs para transcripción y síntesis) como en el ciclo de desarrollo, donde me apoyé en herramientas de IA para acelerar la interfaz y dedicar más tiempo a arquitectura, rendimiento y despliegue.',
        lessons: [
          'Llevar un software desde un script local hasta un instalador real de Windows con web, pagos/planes y soporte.',
          'Gestionar latencia y costes de inferencia serverless en GPU manteniendo buena experiencia de usuario.',
          'Unir mi perfil de Tecnología Multimedia (subtitulado y flujo de vídeo) con ingeniería de software.'
        ]
      },
      en: {
        badge: 'Flagship product',
        title: 'EchoScribe AI Studio',
        summary: 'Windows desktop app and web platform for high-speed Whisper cloud transcription on serverless GPUs, AI summaries, and editor-ready SRT subtitles.',
        metric: 'Shipped product · echoscribe.es · NVIDIA L4 Serverless GPU',
        imageCaption: 'EchoScribe AI Studio main Windows dashboard.',
        metrics: [
          { value: '140x RTF', label: 'Transcription speed on L4 GPU' },
          { value: 'v1.4+', label: 'Signed & verified Windows release' },
          { value: 'Live', label: 'Dedicated website & daily use' }
        ],
        problem:
          'Transcribing long videos and formatting clean subtitles for DaVinci Resolve, Premiere, or CapCut usually forces juggling slow or pricey tools. I built a unified Windows desktop tool that I actively use myself.',
        architecture: [
          'Windows desktop client (Python + modern PyWebView interface) with dark and light themes.',
          'Direct ingestion from local files or media URLs (MP3/MP4) backed by FFmpeg.',
          'Cloud Whisper inference on serverless NVIDIA L4 GPUs with anti-hallucination guardrails and smart .SRT segmentation.',
          'Contextual LLM pipeline to generate structured summaries and headlines inside the same workflow.',
          'Dedicated website (echoscribe.es) hosted on Vercel with Supabase auth and release distribution.'
        ],
        aiRole:
          'AI powers both the core product (Whisper + LLMs) and the build velocity: I used AI coding tools to iterate faster on UI while owning product design, backend integration, and production releases.',
        lessons: [
          'Shipping beyond a notebook: packaging a real Windows installer, landing site, auth, and updates.',
          'Balancing serverless GPU latency and cost while keeping desktop UX snappy.',
          'Bridging my Multimedia degree (video editing & SRT workflows) with real software engineering.'
        ]
      }
    },

    {
      id: 'tfg-deepfakes',
      featured: true,
      category: 'ml',
      categories: ['ml'],
      year: '2026–2028',
      tone: 'cat-research',
      privateRepo: true,
      repoUrl: 'https://github.com/ivangarmir18/TFG_Biometria_Voz_ML',
      stack: ['Python', 'PyTorch', 'SpeechBrain', 'DSP (LFCC/MFCC)', 'Praat', 'FastAPI'],
      es: {
        badge: 'TFG en curso · Privado',
        title: 'Detección forense de deepfakes de audio (TFG)',
        summary: 'Investigación y prototipo para detectar voz clonada en llamadas telefónicas (vishing) combinando análisis físico de la señal acústica y Machine Learning.',
        metric: '95–96% voz limpia · 89,6% VoIP HD · 3.986 muestras · +75 generadores',
        metrics: [
          { value: '95,1–96,0%', label: 'Acierto en banda ancha (ROC-AUC 0,987)' },
          { value: '89,6%', label: 'Acierto en VoIP HD (50–7000 Hz)' },
          { value: '< 100 ms', label: 'Extracción de rasgos en CPU (5 s audio)' }
        ],
        problem:
          'Empecé mi Trabajo de Fin de Grado aproximadamente un año y medio antes del calendario oficial para trabajarlo con rigor real. La pregunta central es si las voces clonadas actuales conservan firmas matemáticas detectables cuando pasan por compresión telefónica y de red.',
        architecture: [
          'Bloque de laboratorio experimental: scripts aislados y reproducibles comparando LFCC vs MFCC, degradación de canal (VoIP HD y telefonía 300–3400 Hz) y distintos modelos.',
          'Base previa pública en biometría vocal (TFG_Biometria_Voz_ML con embeddings ECAPA-TDNN y MVP_VoiceAuthenticator en local).',
          'Evaluación objetiva con ROC-AUC, EER (4,3%), Recall y prioridad en minimizar falsos negativos para alertas informativas no invasivas.',
          'Hoja de ruta hacia códecs reales (AMR-WB / Opus), inferencia en streaming con ventana deslizante y demostrador web con FastAPI.'
        ],
        aiRole:
          'En el TFG la disciplina es estricta: validación por MVPs antes de integrar nada y cero código opaco. Ninguna métrica ni bloque entra en la arquitectura si no aporta ganancia demostrada y si no puedo defenderlo al detalle ante el tribunal.',
        lessons: [
          'Empezar con margen permite experimentar con miles de muestras y decenas de generadores (ElevenLabs, XTTS-v2, F5-TTS, RVC, etc.) en lugar de un prototipo apresurado.',
          'Demostró que la franja 3.000–5.000 Hz concentra gran parte de las huellas útiles y sobrevive en llamadas HD-Voice / VoLTE.',
          'Base directa para mi preparación hacia el máster MUIARFID.'
        ]
      },
      en: {
        badge: 'Thesis in progress · Private',
        title: 'Forensic Audio Deepfake Detection (BSc Thesis)',
        summary: 'Research and prototype for detecting cloned voices over phone channels (vishing), combining acoustic signal analysis with Machine Learning.',
        metric: '95–96% wideband · 89.6% VoIP HD · 3,986 samples · 75+ generators',
        metrics: [
          { value: '95.1–96.0%', label: 'Wideband accuracy (ROC-AUC 0.987)' },
          { value: '89.6%', label: 'VoIP HD accuracy (50–7000 Hz)' },
          { value: '< 100 ms', label: 'CPU feature extraction per 5s window' }
        ],
        problem:
          'I started my Bachelor Thesis roughly 1.5 years ahead of schedule to treat it as genuine research. The core question is whether modern voice-cloning models leave mathematical signatures that survive real telephone and VoIP compression.',
        architecture: [
          'Reproducible experiment suite comparing LFCC vs MFCC, channel degradation (VoIP HD and 300–3400 Hz telephony), and classifier families.',
          'Earlier public groundwork on speaker biometrics (TFG_Biometria_Voz_ML using ECAPA-TDNN embeddings and local MVP_VoiceAuthenticator).',
          'Quantitative evaluation using ROC-AUC, EER (4.3%), and Recall, tuned to minimize false negatives for non-intrusive fraud warnings.',
          'Roadmap includes real network codecs (AMR-WB / Opus), sliding-window streaming inference, and a live FastAPI web demonstrator.'
        ],
        aiRole:
          'Strict engineering rule for the thesis: MVP validation before integration and zero black-box bloat. Every acoustic feature and line of code must justify its value quantitatively and be 100% defensible before the thesis panel.',
        lessons: [
          'Starting early makes it possible to benchmark thousands of samples across 75+ generators (ElevenLabs, XTTS-v2, F5-TTS, RVC, etc.).',
          'Confirmed that the 3–5 kHz band carries strong discriminative cues and survives modern VoLTE / HD-Voice calls.',
          'Direct foundation for my target MUIARFID AI Master at UPV.'
        ]
      }
    },

    {
      id: 'calculadora-macros',
      featured: true,
      category: 'product',
      categories: ['product', 'ml'],
      year: '2026',
      tone: 'cat-ml',
      repoUrl: 'https://github.com/ivangarmir18/Calculadora_Macros',
      stack: ['Python', 'Flask', 'SQLite', 'Vanilla JS', 'Google Gemini', 'Open Food Facts', 'PWA'],
      es: {
        badge: 'Uso diario',
        title: 'Calculadora de Macros',
        summary: 'App personal en Flask y SQLite para registrar comidas cada día desde el PC o el móvil, conectada a Gemini para dictar platos por voz o foto.',
        metric: 'Usada cada día desde hace +2 meses · Voz y fotos con Gemini · PWA',
        metrics: [
          { value: '+2 meses', label: 'De uso diario real sin interrupción' },
          { value: 'Multimodal', label: 'Registro por voz, foto o código EAN' },
          { value: '0 frameworks', label: 'Flask + SQLite + HTML/CSS/JS puro' }
        ],
        problem:
          'Las apps comerciales de conteo de macros suelen estar llenas de publicidad, muros de pago y pantallas lentas. Quería una herramienta rápida hecha a medida para mí, que funcionara igual en el PC y en el móvil.',
        architecture: [
          'Backend ligero en Python (Flask) con base de datos local SQLite, copia de seguridad JSON/CSV y suite de tests de API.',
          'Asistente multimodal con Google Gemini: grabas una nota de voz de hasta 2 minutos o subes una foto del plato y desglosa ingredientes y macros emparejándolos con tu base de datos.',
          'Integración con Open Food Facts, escáner de código de barras, presets de comidas habituales, gráficas SVG de 7/30/90 días y modo claro/oscuro.',
          'Desplegada en Render como PWA instalable en móvil, con arranque en un clic en local y soporte opcional de PIN.'
        ],
        aiRole:
          'Construida rápido apoyándome en IA para iterar la interfaz y centrarme en que fuera cómoda de usar a diario.',
        lessons: [
          'Cuando tú mismo eres el usuario diario, detectas y corriges fricciones de UX en minutos.',
          'Demuestra que con Flask, SQLite y JS puro se puede montar una PWA rápida y mantenible sin sobreingeniería.',
          'Próxima mejora sencilla: activar el bloqueo por contraseña/PIN en la instancia pública de Render.'
        ]
      },
      en: {
        badge: 'Daily tool',
        title: 'Macros Calculator',
        summary: 'Personal Flask and SQLite app to log meals every day from desktop or phone, connected to Gemini for voice notes and meal photos.',
        metric: 'Used every day for 2+ months · Gemini voice & vision · PWA',
        metrics: [
          { value: '2+ months', label: 'Continuous daily personal use' },
          { value: 'Multimodal', label: 'Log via voice, photo, or barcode' },
          { value: 'Zero bloat', label: 'Flask + SQLite + vanilla JS' }
        ],
        problem:
          'Commercial macro trackers are often cluttered with ads, paywalls, and slow flows. I wanted a fast, tailored tool built specifically for myself that works cleanly on both desktop and mobile.',
        architecture: [
          'Lightweight Python (Flask) backend with SQLite persistence, JSON/CSV backups, and an automated API test suite.',
          'Google Gemini multimodal assistant: record a voice note (up to 2 min) or snap a photo of a meal to extract ingredients and match them against saved foods.',
          'Open Food Facts lookup, barcode scanner, meal presets, custom SVG 7/30/90-day charts, and dark/light theme.',
          'Hosted on Render as an installable mobile PWA, plus one-click local scripts and optional PIN protection.'
        ],
        aiRole:
          'Built quickly with AI support to iterate on the UI and focus on keeping daily logging effortless.',
        lessons: [
          'Being your own daily user exposes UX friction immediately and drives pragmatic improvements.',
          'Flask + SQLite + vanilla JS is more than enough to build a responsive, reliable personal PWA.',
          'Next quick improvement: enabling password/PIN protection on the public Render instance.'
        ]
      }
    },

    {
      id: 'maestros-construccion',
      featured: false,
      category: 'product',
      categories: ['product'],
      year: '2026',
      tone: 'cat-product',
      liveUrl: 'https://maestrosdelaconstruccion.vercel.app',
      repoUrl: 'https://github.com/ivangarmir18/Maestros_de_la_Construccion',
      stack: ['HTML5', 'Tailwind CSS', 'JavaScript', 'Vercel', 'Google Gemini', 'OWASP Headers'],
      es: {
        badge: 'Proyecto profesional real',
        title: 'Maestros de la Construcción',
        summary: 'Web corporativa en producción desarrollada para un negocio familiar de reformas en Valencia, con asistente de consulta integrado y despliegue seguro en Vercel.',
        metric: 'Cliente real · Desplegada en Vercel · Cabeceras OWASP',
        metrics: [
          { value: 'Cliente real', label: 'Negocio local de reformas en Valencia' },
          { value: 'Vercel', label: 'Despliegue continuo en producción' },
          { value: 'Gemini API', label: 'Chat serverless para dudas frecuentes' }
        ],
        problem:
          'Un familiar necesitaba presencia web seria y directa para su negocio de reformas en Valencia, sin complicaciones técnicas ni costes mensuales de mantenimiento elevados.',
        architecture: [
          'Web estática responsive (HTML5, Tailwind CSS y JavaScript) orientada a carga rápida, contacto directo por WhatsApp y claridad visual.',
          'Función serverless en Vercel (api/chat.js) conectada a Gemini para responder preguntas básicas de clientes.',
          'Configuración de cabeceras de seguridad en vercel.json (enfoque OWASP), páginas legales y optimización SEO local.'
        ],
        aiRole:
          'Proyecto directo y sin sobreingeniería, usando IA para agilizar maquetación y copy base mientras ajustaba el resultado a las necesidades concretas del negocio.',
        lessons: [
          'Entregar una web real implica pensar en tiempos de carga, textos claros, privacidad, contacto móvil y mantenimiento cero.',
          'No todo proyecto necesita un framework complejo: la mejor solución es la más estable para el cliente.'
        ]
      },
      en: {
        badge: 'Real client project',
        title: 'Maestros de la Construcción',
        summary: 'Production business website built for a family renovation company in Valencia, featuring a serverless Gemini chat assistant and OWASP-hardened Vercel deployment.',
        metric: 'Real client · Live on Vercel · OWASP security headers',
        metrics: [
          { value: 'Real client', label: 'Local renovation business in Valencia' },
          { value: 'Vercel', label: 'Continuous production deployment' },
          { value: 'Gemini API', label: 'Serverless FAQ chat endpoint' }
        ],
        problem:
          'A family member needed a clean, trustworthy website for their renovation business in Valencia without high recurring maintenance costs or bloated tooling.',
        architecture: [
          'Fast responsive site (HTML5, Tailwind CSS, JavaScript) focused on clear services, local trust, and direct WhatsApp contact.',
          'Serverless Vercel endpoint (api/chat.js) powered by Gemini to handle common visitor inquiries.',
          'Security headers configured in vercel.json (OWASP-oriented), legal/privacy pages, and local SEO setup.'
        ],
        aiRole:
          'Straightforward, pragmatic build using AI to speed up layout iteration while tailoring structure and content directly to the client.',
        lessons: [
          'Shipping for a real business means prioritizing mobile usability, clarity, legal pages, and zero-maintenance hosting.',
          'Matching technical simplicity to the problem avoids unnecessary complexity.'
        ]
      }
    },

    {
      id: 'sheets-trading',
      featured: false,
      category: 'data',
      categories: ['data', 'ml'],
      year: '2026',
      tone: 'cat-data',
      repoUrl: 'https://github.com/ivangarmir18/SHEETS_TRADING',
      stack: ['Python', 'yfinance', 'Pandas', 'Scikit-learn', 'Google Sheets API'],
      es: {
        badge: 'ETL + ML cuantitativo',
        title: 'SHEETS TRADING: ETL & DSS Pipeline',
        summary: 'Pipeline ETL modular en Python y Sistema de Soporte a la Decisión para swing trading en velas de 12H, con indicadores técnicos, ML predictivo y volcado automático a Google Sheets.',
        metric: 'Velas 12H · ATR/EMA/RSI/MFI · Automatización en Google Sheets',
        metrics: [
          { value: 'ETL Modular', label: 'Extracción, indicadores y carga separados' },
          { value: '12H', label: 'Marco temporal para filtrar ruido intradía' },
          { value: 'Auto-DSS', label: 'Cálculo de entradas, stops y targets' }
        ],
        problem:
          'Analizar manualmente decenas de activos, calcular gestión de riesgo y registrar niveles de entrada consume horas y introduce errores humanos. Evolucioné un primer prototipo (Proyecto-Trading) hacia un pipeline estructurado.',
        architecture: [
          'Extracción concurrente de datos históricos (12H) mediante yfinance para múltiples activos.',
          'Cálculo vectorizado de indicadores técnicos (ATR, EMAs, RSI, MFI) y scoring estadístico con módulo de ML.',
          'Carga automatizada en un panel de Google Sheets inyectando fórmulas dinámicas para entradas escalonadas, stops y objetivos.'
        ],
        aiRole:
          'Tal como documento en el propio README del repo: diseñé la arquitectura ETL, la lógica financiera y la separación de módulos, apoyándome en IA para agilizar la sintaxis en Python y la optimización del código.',
        lessons: [
          'Separar extracción, transformación y carga simplifica muchísimo depurar y ampliar un pipeline de datos.',
          'Automatizar la gestión de riesgo evita decisiones impulsivas y ahorra horas de trabajo mecánico.'
        ]
      },
      en: {
        badge: 'Quantitative ETL + ML',
        title: 'SHEETS TRADING: ETL & DSS Pipeline',
        summary: 'Modular Python ETL pipeline and Decision Support System for 12H swing trading, combining technical indicators, predictive ML scoring, and automated Google Sheets dashboards.',
        metric: '12H candles · ATR/EMA/RSI/MFI · Automated Google Sheets sync',
        metrics: [
          { value: 'Modular ETL', label: 'Decoupled extract, transform & load' },
          { value: '12H', label: 'Timeframe chosen to filter intraday noise' },
          { value: 'Auto-DSS', label: 'Staged entries, stops & targets' }
        ],
        problem:
          'Manually scanning dozens of assets, computing position risk, and logging levels is tedious and error-prone. I evolved an earlier prototype (Proyecto-Trading) into a structured pipeline.',
        architecture: [
          'Concurrent historical data ingestion (12H candles) across asset watchlists via yfinance.',
          'Vectorized indicator calculations (ATR, EMAs, RSI, MFI) paired with a predictive ML scoring stage.',
          'Automated load into a Google Sheets control panel with dynamic formulas for entries, stop-losses, and targets.'
        ],
        aiRole:
          'As stated directly in the repository README: I designed the ETL architecture, business rules, and module boundaries, using AI to accelerate Python syntax and boilerplate optimization.',
        lessons: [
          'Decoupling extract, transform, and load stages makes data pipelines far easier to test and maintain.',
          'Automating risk calculations removes manual spreadsheet errors.'
        ]
      }
    },

    {
      id: 'tecnoempleo-scraper',
      featured: false,
      category: 'data',
      categories: ['data'],
      year: '2026',
      tone: 'cat-data',
      repoUrl: 'https://github.com/ivangarmir18/Tecnoempleo-Offers-Scraper',
      stack: ['Python', 'BeautifulSoup', 'Pandas', 'SQLite', 'Matplotlib'],
      es: {
        badge: 'Análisis de mercado',
        title: 'Tecnoempleo Offers Scraper',
        summary: 'Pipeline ETL ligero en Python para extraer, limpiar y analizar salarios reales publicados en ofertas de empleo tech en España (foco en Python en Valencia y remoto).',
        metric: '~200 ofertas scrapeadas · Salario mínimo medio detectado: 34.680 €',
        metrics: [
          { value: '~200', label: 'Ofertas extraídas y deduplicadas' },
          { value: '34.680 €', label: 'Salario mínimo medio encontrado (Python)' },
          { value: 'SQLite', label: 'Persistencia estructurada para análisis' }
        ],
        problem:
          'Muchas ofertas IT ocultan el salario o usan textos desordenados. Quería comprobar con datos reales qué estaban pagando las empresas a perfiles Python en Valencia y en remoto en lugar de fiarme de estimaciones genéricas.',
        architecture: [
          'data_extraction.py: scraping con requests y BeautifulSoup, limpieza de duplicados con Pandas, parseo de rangos salariales en texto a valores numéricos y guardado en SQLite.',
          'data_analysis.py: consultas sobre SQLite descartando ofertas sin salario, cálculo de medias reales y generación de gráficas comparativas con Matplotlib.',
          'Configuración extensible mediante diccionario de búsquedas para cambiar fácilmente de rol o ciudad.'
        ],
        aiRole:
          'Script compacto y directo pensado para responder una pregunta concreta con datos limpios y reproducibles.',
        lessons: [
          'Limpiar texto real del mundo laboral (rangos inconsistentes, duplicados, campos vacíos) es gran parte del trabajo real de datos.',
          'Separar extracción y análisis permite re-analizar el dataset sin volver a lanzar peticiones web.'
        ]
      },
      en: {
        badge: 'Market analysis',
        title: 'Tecnoempleo Offers Scraper',
        summary: 'Lightweight Python ETL pipeline to scrape, clean, and analyze real disclosed salaries from Spanish IT job listings (focused on Python roles in Valencia and Remote).',
        metric: '~200 listings scraped · Avg minimum salary found: €34,680',
        metrics: [
          { value: '~200', label: 'Raw listings scraped & deduplicated' },
          { value: '€34,680', label: 'Average minimum Python salary found' },
          { value: 'SQLite', label: 'Structured local dataset for analysis' }
        ],
        problem:
          'Most tech listings hide pay or format ranges inconsistently. I wanted real, data-driven numbers on what companies actually pay Python developers in Valencia and Remote Spain.',
        architecture: [
          'data_extraction.py: scrapes search results via requests and BeautifulSoup, deduplicates with Pandas, parses messy salary strings into numeric floats, and persists to SQLite.',
          'data_analysis.py: filters disclosed salaries, computes market averages, and plots top-paying companies using Matplotlib.',
          'Configurable target search dictionary to switch roles or cities without touching scraper logic.'
        ],
        aiRole:
          'Focused, lightweight utility built to answer a concrete market question with reproducible data.',
        lessons: [
          'Cleaning messy real-world strings and duplicates is where most practical data engineering happens.',
          'Splitting extraction from analysis lets you iterate on metrics without re-scraping.'
        ]
      }
    },

    {
      id: 'lol-meta-scraper',
      featured: false,
      category: 'data',
      categories: ['data'],
      year: '2026',
      tone: 'cat-data',
      repoUrl: 'https://github.com/ivangarmir18/LoL_Meta-Scraper',
      stack: ['Python', 'Selenium', 'Tkinter', 'Threading / Queue', 'Google Sheets API'],
      es: {
        badge: 'Scraping + GUI asíncrona',
        title: 'LoL Meta-Scraper',
        summary: 'Aplicación de escritorio con interfaz Tkinter asíncrona y Selenium que extrae estadísticas competitivas (winrates, banrates, sinergias) y las sincroniza con Google Sheets.',
        metric: 'GUI sin bloqueos (threading + queue) · Sync automático en Sheets',
        metrics: [
          { value: 'Asíncrono', label: 'Scraping en hilo secundario con colas' },
          { value: 'Selenium', label: 'Extracción optimizada con WebDriver' },
          { value: 'Sheets API', label: 'Volcado estructurado en la nube' }
        ],
        problem:
          'Consultar estadísticas actualizadas de parches, counters y sinergias manualmente entre varias pestañas era lento. Quería automatizar la recogida y centralizar los datos en una hoja analítica.',
        architecture: [
          'Interfaz de escritorio en Tkinter con tabla Treeview, barra de progreso y consola de logs en vivo.',
          'Concurrencia mediante threading y queue para aislar Selenium del hilo principal y evitar congelaciones de la interfaz.',
          'Normalización de métricas competitivas y carga automatizada en Google Sheets.'
        ],
        aiRole:
          'Diseñé el flujo ETL y la estructura concurrente, utilizando IA como soporte para agilizar la interfaz Tkinter y ajustes de Selenium.',
        lessons: [
          'Practicar concurrencia real en aplicaciones de escritorio (hilo de UI separado del trabajo de red).',
          'Diseño de scrapers resilientes que normalizan datos antes de escribir en almacenamiento externo.'
        ]
      },
      en: {
        badge: 'Scraping + async GUI',
        title: 'LoL Meta-Scraper',
        summary: 'Desktop tool with an async Tkinter GUI and Selenium backend that extracts live competitive game stats (winrates, banrates, synergies) and syncs them to Google Sheets.',
        metric: 'Non-blocking GUI (threading + queue) · Live Google Sheets sync',
        metrics: [
          { value: 'Async', label: 'Worker threads decoupled via queue' },
          { value: 'Selenium', label: 'Optimized WebDriver extraction' },
          { value: 'Sheets API', label: 'Automated cloud dataset updates' }
        ],
        problem:
          'Checking patch stats, counters, and synergies across multiple websites manually was slow. I built a desktop scraper to automate ingestion into an analytical Google Sheet.',
        architecture: [
          'Tkinter desktop interface featuring a live Treeview metrics table, progress bar, and log console.',
          'Background threading and queue communication to keep the UI responsive while Selenium scrapes.',
          'Data normalization layer pushing clean tables directly to Google Sheets.'
        ],
        aiRole:
          'I designed the ETL pipeline and threading model, leaning on AI to speed up Tkinter layout and Selenium boilerplate.',
        lessons: [
          'Hands-on practice with UI concurrency in desktop Python apps.',
          'Normalizing scraped web data cleanly before pushing to external sheets.'
        ]
      }
    },

    {
      id: 'bodeguetes-tecweb',
      featured: false,
      category: 'product',
      categories: ['product'],
      year: '2026',
      tone: 'cat-amber',
      repoUrl: 'https://github.com/ivangarmir18/Proyecto-Equipo-Tecweb',
      stack: ['HTML5', 'CSS3', 'JavaScript', 'Git (Equipo)'],
      es: {
        badge: 'Trabajo en equipo UPV',
        title: 'Casa de Comidas Bodeguetes',
        summary: 'Proyecto web colaborativo de universidad en HTML, CSS y JavaScript puro para un comercio local de comida para llevar, con catálogo interactivo y organización clara.',
        metric: 'Proyecto grupal UPV · HTML/CSS/JS puro · Flujo colaborativo en Git',
        metrics: [
          { value: 'Equipo', label: 'Desarrollo coordinado con Git/GitHub' },
          { value: 'Vanilla Web', label: 'HTML, CSS y JavaScript sin frameworks' },
          { value: 'UX Local', label: 'Menú interactivo para comercio real' }
        ],
        problem:
          'Diseñar y maquetar en equipo una web clara, rápida y usable para un negocio real de comida para llevar como proyecto de la asignatura de Tecnologías Web en la UPV.',
        architecture: [
          'Estructura multipágina en HTML5 semántico y CSS responsive.',
          'Tarjetas dinámicas de platos y filtrado/interacción con el menú en JavaScript puro.',
          'Coordinación de ramas, assets y revisiones entre compañeros mediante GitHub.'
        ],
        aiRole:
          'Proyecto académico construido en equipo reforzando fundamentos de maquetación, DOM y trabajo colaborativo con control de versiones.',
        lessons: [
          'Coordinación real con compañeros en un mismo repositorio Git.',
          'Consolidar bases de diseño web limpio sin depender de librerías externas.'
        ]
      },
      en: {
        badge: 'UPV team project',
        title: 'Casa de Comidas Bodeguetes',
        summary: 'Collaborative university web project built in pure HTML, CSS, and JavaScript for a local takeaway shop, featuring dynamic dish cards and clean navigation.',
        metric: 'UPV team build · Pure HTML/CSS/JS · Collaborative Git workflow',
        metrics: [
          { value: 'Teamwork', label: 'Coordinated via Git & GitHub' },
          { value: 'Vanilla Web', label: 'Pure HTML, CSS, and JavaScript' },
          { value: 'Local UX', label: 'Interactive menu for a local shop' }
        ],
        problem:
          'Design and build a practical, easy-to-use website in a university team for a local takeaway business as part of our Web Technologies course at UPV.',
        architecture: [
          'Semantic multi-page HTML5 layout with responsive CSS styling.',
          'Dynamic dish cards and menu interactions written in vanilla JavaScript.',
          'Shared asset management and collaborative version control on GitHub.'
        ],
        aiRole:
          'Academic team build focused on web fundamentals, DOM manipulation, and collaborative Git workflows.',
        lessons: [
          'Collaborating cleanly across teammates in a shared Git repository.',
          'Building solid responsive web interfaces from scratch without heavy dependencies.'
        ]
      }
    },
    {
      id: 'cuidar-a-quien-cuida',
      featured: false,
      category: 'product',
      categories: ['product'],
      year: '2026',
      tone: 'cat-product',
      liveUrl: 'https://cuidar-a-quien-cuida.vercel.app/',
      repoUrl: 'https://github.com/ivangarmir18/cuidar-a-quien-cuida',
      stack: ['HTML5 Semántico', 'CSS3', 'JavaScript Vanilla', 'WCAG AA/AAA', 'i18n ES/EN', 'Vercel'],
      es: {
        badge: 'Apoyo a proyecto familiar · Web',
        title: 'Cuidar a quien cuida',
        summary: 'Colaboración guiada para ayudar a un familiar a convertir su trabajo universitario de Trabajo Social (UV) en una web real, bilingüe (ES/EN) y accesible para personas sordas, siguiendo sus pautas y contenidos.',
        metric: 'Desplegada en Vercel · Bilingüe ES/EN · WCAG AA/AAA',
        metrics: [
          { value: 'ES / EN', label: 'Cambio de idioma instantáneo sin recarga' },
          { value: 'WCAG AAA', label: 'Alto contraste, lectura fácil real y 100% visual' },
          { value: '0 deps', label: 'HTML, CSS y JS puros con QR e impresión' }
        ],
        problem:
          'Un familiar necesitaba transformar el borrador básico de su campaña universitaria de Trabajo Social (Universitat de València) en una web real, clara, adaptada a móvil y accesible también para personas sordas, siguiendo fielmente sus pautas, textos y recursos de València.',
        architecture: [
          'Sistema i18n ligero en JavaScript vanilla con persistencia en localStorage, atributos ARIA dinámicos y modo Lectura fácil que simplifica de verdad los textos a frases cortas.',
          'Barra de accesibilidad con tamaño de letra escalable (90%–128%) anclada en píxeles fijos para evitar saltos bajo el cursor, más modo Alto contraste WCAG AAA.',
          'Guía interactiva de pausa visual de 10 segundos (sin audio obligatorio) y directorio filtrable de recursos reales en València con contacto escrito prioritario (email, WhatsApp/SMS y referencia a SVIsual).',
          'Código QR SVG incrustado, hoja de estilos @media print y despliegue estático en Vercel.'
        ],
        aiRole:
          'Trabajo práctico siguiendo requisitos de un tercero: aterrizar un documento académico extenso y sus requisitos de inclusión en una interfaz ligera, mantenible y sin dependencias.',
        lessons: [
          'Traducir las necesidades y pautas de otra persona (no técnica) en un producto web limpio y fácil de usar.',
          'Aplicar accesibilidad útil de verdad: contacto escrito para personas sordas, controles estables al escalar la fuente y lectura fácil real.'
        ]
      },
      en: {
        badge: 'Family project support · Web',
        title: 'Cuidar a quien cuida',
        summary: 'Guided collaboration helping a family member turn their Social Work university assignment (UV) into a live, bilingual (ES/EN), deaf-accessible website following their exact guidelines and local resources.',
        metric: 'Deployed on Vercel · Bilingual ES/EN · WCAG AA/AAA',
        metrics: [
          { value: 'ES / EN', label: 'Instant client-side language switching' },
          { value: 'WCAG AAA', label: 'High contrast, real Easy Read & 100% visual' },
          { value: '0 deps', label: 'Pure HTML, CSS & JS with QR & print view' }
        ],
        problem:
          'A family member needed to turn a rough draft for their Social Work university campaign (Universitat de València) into a real, mobile-ready, bilingual website accessible to deaf and hard-of-hearing caregivers while staying faithful to their content and guidelines.',
        architecture: [
          'Lightweight vanilla JS i18n layer with localStorage persistence, dynamic ARIA labels, and a real Easy Read mode that simplifies copy into short, single-column statements.',
          'Fixed-pixel accessibility toolbar with text scaling (90%–128%) that never shifts buttons under the cursor, plus a WCAG AAA High Contrast mode.',
          '100% visual 10-second breathing pause widget (zero audio required) and filterable València resource directory prioritizing written contact (email, WhatsApp/SMS, and SVIsual video-interpreting).',
          'Embedded SVG QR code, @media print stylesheet, and static deployment on Vercel.'
        ],
        aiRole:
          'Practical client-style build: turning a non-technical brief and academic document into a fast, zero-dependency accessible website.',
        lessons: [
          'Translating a non-technical person\'s guidelines and constraints into a clean, usable web product.',
          'Building accessibility features that genuinely help users rather than superficial toggles.'
        ]
      }
    }
  ],

  education: {
    es: {
      eyebrow: 'Formación académica y certificaciones',
      title: 'Educación y Certificados',
      lead: 'Mi base universitaria en la UPV, el objetivo hacia el máster MUIARFID y las certificaciones técnicas que complementan la carrera.',
      academicTitle: 'Formación reglada y objetivo futuro',
      academicItems: [
        {
          period: 'Objetivo 2028',
          badge: 'Próximo paso',
          tone: 'cat-ml',
          title: 'MUIARFID — Máster en IA, Reconocimiento de Formas e Imagen Digital',
          institution: 'Universitat Politècnica de València (UPV)',
          details: 'Preparando desde 3º la base en Machine Learning, procesamiento de señal acústica y modelado cuantitativo para especializarme en IA aplicada.'
        },
        {
          period: '2024 – Actualidad',
          badge: '3º Curso · 3 Matrículas de Honor',
          tone: 'cat-product',
          title: 'Grado en Tecnología Digital y Multimedia',
          institution: 'Universitat Politècnica de València (UPV)',
          details: 'Formación en programación, sistemas multimedia, web, señal/audio y desarrollo interactivo. 3 Matrículas de Honor obtenidas hasta la fecha.'
        },
        {
          period: '2022 – 2024',
          badge: 'Expediente 8,72 · EBAU 11,72',
          tone: 'cat-amber',
          title: 'Bachillerato Científico-Técnico',
          institution: 'Nuestra Señora del Socorro (Benetússer, Valencia)',
          details: 'Rama científico-técnica con nota media de 8,72 y 11,72 en la EBAU.'
        }
      ],
      certsTitle: 'Certificaciones técnicas',
      certs: [
        {
          year: '2026',
          issuer: 'freeCodeCamp · 300 horas',
          title: 'Python Developer Certification',
          desc: 'Programación orientada a objetos, estructuras de datos, algoritmos y lógica estructurada en Python.'
        },
        {
          year: '2026',
          issuer: 'freeCodeCamp · 5 proyectos SQL',
          title: 'Relational Databases',
          desc: 'Diseño y administración de PostgreSQL, Bash Scripting y Git (proyectos: World Cup, Salon, Periodic Table, Celestial Bodies y Number Guessing).'
        },
        {
          year: '2026',
          issuer: 'IBM SkillsBuild',
          title: 'AI Fundamentals',
          desc: 'Fundamentos de inteligencia artificial, aprendizaje automático, procesamiento del lenguaje y ética aplicada.'
        }
      ],
      langCertsTitle: 'Certificaciones de idiomas',
      langCerts: [
        {
          year: '2025',
          issuer: 'CertAcles · Centro de Lenguas UPV',
          title: 'Inglés B2 (Oficial MCER)',
          desc: 'Examen Ciclo Intermedio de Inglés B2 — CertAcles acreditado por la Universitat Politècnica de València (mayo 2025).'
        },
        {
          year: '2024',
          issuer: 'Acreditación oficial Bachillerato',
          title: 'Valenciano C1 (Oficial)',
          desc: 'Certificado oficial de nivel C1 en valenciano (MCER).'
        },
        {
          year: 'Oficial',
          issuer: 'Acreditación oficial',
          title: 'Francés A2',
          desc: 'Nivel básico acreditado (A2 MCER). Castellano como lengua nativa.'
        }
      ]
    },
    en: {
      eyebrow: 'Academic background & credentials',
      title: 'Education & Certificates',
      lead: 'My university track at UPV, my goal toward the MUIARFID AI Master, and technical certifications completed alongside the degree.',
      academicTitle: 'Academic track & next goal',
      academicItems: [
        {
          period: 'Target 2028',
          badge: 'Next goal',
          tone: 'cat-ml',
          title: 'MUIARFID — MSc in AI, Pattern Recognition & Digital Imaging',
          institution: 'Universitat Politècnica de València (UPV)',
          details: 'Actively preparing my foundations in Machine Learning, acoustic signal processing, and quantitative modeling starting from my 3rd undergraduate year.'
        },
        {
          period: '2024 – Present',
          badge: '3rd Year · 3 Honors (MH)',
          tone: 'cat-product',
          title: 'BSc in Digital & Multimedia Technology',
          institution: 'Universitat Politècnica de València (UPV)',
          details: 'Coursework spanning programming, multimedia systems, web engineering, audio/signal processing, and interactive media. Awarded 3 Distinctions (Matrículas de Honor).'
        },
        {
          period: '2022 – 2024',
          badge: 'GPA 8.72/10 · EBAU 11.72/14',
          tone: 'cat-amber',
          title: 'Science & Technology Baccalaureate',
          institution: 'Nuestra Señora del Socorro (Benetússer, Valencia)',
          details: 'Science and engineering track with an 8.72/10 average and 11.72/14 university entrance score.'
        }
      ],
      certsTitle: 'Technical certifications',
      certs: [
        {
          year: '2026',
          issuer: 'freeCodeCamp · 300 hours',
          title: 'Python Developer Certification',
          desc: 'Object-oriented programming, data structures, algorithmic problem solving, and clean Python architecture.'
        },
        {
          year: '2026',
          issuer: 'freeCodeCamp · 5 SQL projects',
          title: 'Relational Databases',
          desc: 'PostgreSQL schema design, Bash scripting, and Git (completed 5 database projects: World Cup, Salon, Periodic Table, Celestial Bodies, and Number Guessing).'
        },
        {
          year: '2026',
          issuer: 'IBM SkillsBuild',
          title: 'AI Fundamentals',
          desc: 'Core concepts in artificial intelligence, machine learning workflows, NLP, and responsible AI.'
        }
      ],
      langCertsTitle: 'Language certifications',
      langCerts: [
        {
          year: '2025',
          issuer: 'CertAcles · UPV Language Center',
          title: 'English B2 (Official CEFR)',
          desc: 'Intermediate Level of English B2 — CertAcles certified by Universitat Politècnica de València (May 2025).'
        },
        {
          year: '2024',
          issuer: 'Official Baccalaureate Accreditation',
          title: 'Valencian C1 (Official)',
          desc: 'Official C1 level certification in Valencian (CEFR).'
        },
        {
          year: 'Official',
          issuer: 'Official Accreditation',
          title: 'French A2',
          desc: 'Certified A2 level (CEFR). Native Spanish speaker.'
        }
      ]
    }
  },

  contact: {
    es: {
      eyebrow: 'Contacto',
      title: 'Hablemos',
      lead: 'Si tienes un equipo donde encaje para prácticas (verano o 4º de carrera) o quieres comentar algún proyecto, escríbeme sin problema.',
      availabilityTitle: 'Qué estoy buscando',
      availabilityBody:
        'Me gustaría hacer prácticas curriculares o extracurriculares en un equipo real donde trabajar con Python, datos o Machine Learning, aprender buenas prácticas y aportar ganas, criterio de producto y comunicación directa. Vivo en Benetússer (Valencia), tengo carnet B y puedo trabajar presencial en Valencia, híbrido o en remoto.',
      status: 'Disponible para prácticas · Verano / 4º curso',
      copyBtn: 'Copiar',
      copied: 'Copiado',
      openBtn: 'Abrir',
      cvTitle: 'Currículum Vitae',
      cvSub: 'CV — Iván García Miranda.pdf',
      cvBtn: 'Abrir PDF'
    },
    en: {
      eyebrow: 'Contact',
      title: 'Get in touch',
      lead: 'If you have a summer or 4th-year internship where I could be a good fit, or want to talk about a project, feel free to write.',
      availabilityTitle: 'What I am looking for',
      availabilityBody:
        'I am looking for a curricular or extracurricular internship in a real engineering team working with Python, data, or Machine Learning — somewhere I can learn fast and bring product sense and direct communication. Based near Valencia (driver’s license), open to on-site, hybrid, or remote.',
      status: 'Open to internships · Summer / 4th year',
      copyBtn: 'Copy',
      copied: 'Copied',
      openBtn: 'Open',
      cvTitle: 'Curriculum Vitae',
      cvSub: 'CV — Iván García Miranda.pdf',
      cvBtn: 'Open PDF'
    }
  }
};
