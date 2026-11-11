import type { Dict } from "./types";

/**
 * Diccionario en español. Los nombres de empresas, productos y tecnologías nunca se traducen.
 */
export const es: Dict = {
  htmlLang: "es",

  nav: {
    "/solucoes": "Soluciones",
    "/cloud-services": "Cloud Services",
    "/database-services": "Database Services",
    "/projetos-de-ti": "Proyectos de TI",
    "/licenciamento": "Licenciamiento de Software",
    "/sobre": "Quiénes somos",
    "/certificacoes": "Certificaciones",
    "/parceiros": "Socios",
    "/blog": "Noticias",
    "/contato": "Contacto",
  },

  common: {
    home: "Inicio",
    talkToSpecialist: "Hable con un especialista",
    talkToConsultant: "Hablar con un consultor",
    knowSolution: "Conozca la solución",
    knowOurSolutions: "Conozca nuestras soluciones",
    seeAllSolutions: "Ver todas las soluciones",
    readArticle: "Leer artículo",
    seeAllArticles: "Ver todos los artículos",
    openMenu: "Abrir menú",
    closeMenu: "Cerrar menú",
    mainNav: "Navegación principal",
    mobileNav: "Navegación móvil",
    homeAria: "Datacosmos — página de inicio",
    logoAlt: "Datacosmos — Database and Cloud Services",
    language: "Idioma",
    languagePt: "Portugués",
    languageEn: "Inglés",
    languageEs: "Español",
    logoOf: (name: string) => `Logotipo de ${name}`,
  },

  hero: {
    badge: "Cloud • Bases de datos • Infraestructura",
    titleStart: "Especialistas en Gestión de",
    titleHighlight: "Cloud",
    titleEnd: "y Bases de Datos",
    description:
      "Impulsamos su liderazgo en el mercado con soluciones de cloud y bases de datos personalizadas, garantizando eficiencia operativa e innovación acelerada.",
    specialistsIn: "Conozca nuestras soluciones",
    workWith: "Con el apoyo de las mayores empresas de tecnología del mundo",
    pillars: {
      cloud: "Cloud Services",
      database: "Database Services",
      infrastructure: "Proyectos de TI",
      security: "Licenciamiento de Software",
    },
    floatingOne: { label: "Gestión de Cloud", value: "Reducción de costos" },
    floatingTwo: { title: "Database Services", subtitle: "Gestión completa de su base de datos" },
  },

  cloudSection: {
    eyebrow: "Cloud Services",
    title: "Impulse resultados con las soluciones líderes del mercado en Cloud y Bases de Datos",
    description:
      "Impulsamos su liderazgo en el mercado con soluciones de cloud y bases de datos personalizadas, garantizando eficiencia operativa e innovación acelerada.",
    cta: "Más información",
  },

  specialists: {
    eyebrow: "Conozca Datacosmos",
    title: "Su nuevo socio tecnológico",
    description:
      "Fundada en 2019, Datacosmos es una consultora de tecnología especializada en servicios de bases de datos e infraestructura cloud, con proyectos en todo Brasil.",
    items: {
      team: {
        title: "Nuestra misión",
        text: "Impulsar empresas mediante el mejor y más eficiente uso de datos, análisis y tecnologías en la nube.",
      },
      critical: {
        title: "Nuestro origen",
        text: "Profesionales con más de 25 años de experiencia en consultoría tecnológica.",
      },
      cloud: {
        title: "Gestión de Infraestructura Cloud",
        text: "Soluciones a medida para maximizar la eficiencia y reducir costos.",
      },
      database: {
        title: "Gestión completa de bases de datos",
        text: "Administración para una infraestructura segura, eficiente y alineada con su negocio.",
      },
      projects: {
        title: "Tecnología que genera valor real",
        text: "Proyectos de TI para impulsar la innovación y optimizar operaciones.",
      },
    },
  },

  solutions: {
    eyebrow: "Servicios",
    title: "Soluciones de Cloud y Bases de Datos",
    description: "Soluciones personalizadas para garantizar eficiencia operativa e innovación acelerada.",
  },

  services: {
    "cloud-services": {
      category: "Cloud",
      title: "Cloud Services",
      description:
        "Gestión de Infraestructura Cloud: soluciones a medida para maximizar la eficiencia y reducir costos.",
      short: "Elevando su infraestructura a Cloud con excelencia e innovación.",
      topics: ["IaaS", "PaaS", "DBaaS", "Kubernetes", "Migración a Cloud", "Monitoreo"],
      intro:
        "En Datacosmos, entendemos que la nube es más que una tecnología: es una revolución. Con nuestros servicios y soluciones cloud, puede transformar, innovar y escalar su negocio.",
      highlights: [
        {
          title: "Gestión Completa de Infraestructura",
          text: "Confíenos la gestión continua de su infraestructura cloud. Garantizamos rendimiento, seguridad y optimización de costos 24/7 para IaaS, PaaS y DBaaS.",
        },
        {
          title: "Monitoreo con Panel Exclusivo",
          text: "Acceda a información en tiempo real con nuestro panel exclusivo. Monitoree el rendimiento, la utilización de recursos y la seguridad de su infraestructura para tomar decisiones fundamentadas.",
        },
        {
          title: "Soporte y Mantenimiento",
          text: "Nuestro soporte proactivo y el mantenimiento preventivo garantizan la máxima disponibilidad y rendimiento de sus servicios cloud, ayudando a resolver problemas antes de que afecten a su negocio.",
        },
        {
          title: "Migración a Cloud",
          text: "Simplifique su migración a la nube. Nuestro enfoque personalizado garantiza una transición fluida y eficiente, desde la evaluación inicial hasta la ejecución.",
        },
        {
          title: "Soluciones Kubernetes",
          text: "Desbloquee el potencial de la orquestación de contenedores. Nuestras soluciones Kubernetes facilitan la implementación, el escalado y la gestión de aplicaciones, promoviendo agilidad e innovación.",
        },
        {
          title: "Consultoría en Estrategia Cloud",
          text: "Defina la estrategia cloud ideal para su negocio. Ofrecemos consultoría especializada para identificar las mejores prácticas y arquitecturas para alcanzar sus objetivos.",
        },
      ],
    },
    "database-services": {
      category: "Bases de Datos",
      title: "Database Services",
      description: "Administración y gestión integral de su base de datos.",
      short: "Potencie sus datos con soluciones avanzadas y personalizadas.",
      topics: ["Oracle", "SQL Server", "MySQL", "PostgreSQL", "ClickHouse", "MongoDB"],
      intro:
        "En Datacosmos, reconocemos el valor crítico de los datos en la era digital. Nuestros servicios de bases de datos están diseñados para garantizar que su infraestructura de datos sea segura, eficiente y esté perfectamente alineada con las necesidades de su negocio, desde la optimización del rendimiento hasta la alta disponibilidad.",
      highlights: [
        {
          title: "Monitoreo y Soporte Continuo de Bases de Datos",
          text: "Monitoreo proactivo y soporte dedicado para garantizar operaciones ininterrumpidas y optimizar el rendimiento de su base de datos.",
        },
        {
          title: "Estrategias de Optimización de Bases de Datos",
          text: "Servicios especializados para aumentar la eficiencia operativa, reducir costos y mejorar la respuesta de la base de datos.",
        },
        {
          title: "Consultoría y Gestión de Bases de Datos",
          text: "Consultoría estratégica para aprovechar las tecnologías de bases de datos, adaptándolas a las necesidades y objetivos específicos de su negocio.",
        },
        {
          title: "Desarrollo e Implementación de Proyectos de Bases de Datos",
          text: "Creación de soluciones de bases de datos personalizadas, desde la concepción hasta la implementación, para atender demandas específicas.",
        },
        {
          title: "Escalabilidad de Bases de Datos para Grandes Volúmenes",
          text: "Estrategias sólidas para proteger sus datos ante cualquier eventualidad, garantizando la continuidad del negocio y minimizando riesgos.",
        },
        {
          title: "Migración de Bases de Datos",
          text: "Asistencia especializada en la migración de bases de datos, garantizando transiciones fluidas, seguras y sin pérdida de datos.",
        },
      ],
    },
    "projetos-de-ti": {
      category: "Infraestructura",
      title: "Proyectos de TI",
      description: "Los proyectos de cloud y bases de datos más completos y complejos.",
      short: "Transformando tecnología en valor real para su negocio.",
      topics: [
        "Diagnóstico de Bases de Datos",
        "Diagnóstico de Infraestructura Cloud",
        "Revisión de Entornos de TI",
        "Oracle Golden Gate",
        "Oracle SOA Suite",
        "DevOps y SRE",
      ],
      intro:
        "En Datacosmos, creemos que los proyectos de TI deben impulsar la innovación y optimizar las operaciones, transformando la tecnología en valor real para su negocio. Nuestro enfoque integral, desde diagnósticos precisos hasta la implementación de soluciones avanzadas, garantiza que su infraestructura y aplicaciones estén alineadas con los objetivos estratégicos de su negocio.",
      highlights: [
        {
          title: "Diagnóstico de Bases de Datos",
          text: "Evaluaciones profundas para optimizar sus bases de datos, garantizando eficiencia, seguridad y un mejor rendimiento.",
        },
        {
          title: "Diagnóstico de Infraestructura Cloud",
          text: "Análisis completos de su infraestructura cloud para promover mejoras significativas en escalabilidad, seguridad y eficiencia de costos.",
        },
        {
          title: "Revisión de Entornos de TI",
          text: "Revisión integral de sus entornos de TI para identificar vulnerabilidades, ineficiencias y oportunidades de optimización, garantizando una infraestructura ágil y resiliente.",
        },
        {
          title: "Oracle Golden Gate",
          text: "Implementación de soluciones de replicación de datos en tiempo real, facilitando la integración y sincronización de datos de manera eficiente y segura.",
        },
        {
          title: "Oracle SOA Suite",
          text: "Utilización de Oracle SOA Suite para integrar aplicaciones y servicios de forma ágil, promoviendo una arquitectura de TI flexible y eficaz.",
        },
        {
          title: "DevOps y SRE",
          text: "Aceleramos la entrega de software con la integración de DevOps y SRE, mejorando la colaboración, la automatización y la resiliencia. Nuestras estrategias garantizan un desarrollo ágil y operaciones confiables.",
        },
      ],
    },
    licenciamento: {
      category: "Licenciamiento",
      title: "Licenciamiento de Software",
      description: "Estrategias inteligentes para optimizar inversiones y garantizar el cumplimiento normativo.",
      short: "Estrategias de licenciamiento para la eficiencia, el cumplimiento normativo y el ahorro.",
      topics: [
        "Consultoría de Licenciamiento",
        "Gestión de Portafolio de Licencias",
        "Auditoría de Cumplimiento",
        "Entornos Virtuales",
        "Bases de Datos",
        "Software como Servicio (SaaS)",
      ],
      intro:
        "Datacosmos es especialista en estrategias de licenciamiento de software que garantizan el cumplimiento normativo, optimizan costos y apoyan el crecimiento y la transformación digital de su negocio. Ofrecemos gestión y consultoría de licencias para una gama completa de productos de software.",
      highlights: [
        {
          title: "Consultoría de Licenciamiento",
          text: "Soluciones de licenciamiento Microsoft y Oracle, adecuadas a sus necesidades empresariales y requisitos de cumplimiento normativo.",
        },
        {
          title: "Gestión de Portafolio de Licencias",
          text: "Gestión completa de su portafolio de licencias para maximizar el valor de sus inversiones en software y evitar gastos innecesarios.",
        },
        {
          title: "Auditoría de Cumplimiento",
          text: "Servicios de auditoría para evaluar y garantizar que sus licencias de software cumplan los términos y condiciones de los proveedores, minimizando riesgos legales.",
        },
        {
          title: "Licenciamiento para Entornos Virtuales",
          text: "Estrategias de licenciamiento específicas para entornos virtuales y en la nube, garantizando que aproveche al máximo las posibilidades de escalabilidad y flexibilidad.",
        },
        {
          title: "Optimización de Licencias para Bases de Datos",
          text: "Soluciones de licenciamiento para optimizar el uso y el costo de las licencias de bases de datos, incluidos Microsoft SQL Server, Oracle Database y otros.",
        },
        {
          title: "Software como Servicio (SaaS)",
          text: "Gestión y consultoría de licencias SaaS para garantizar que aproveche la flexibilidad y la eficiencia de costos de los servicios basados en la nube.",
        },
      ],
    },
  },

  servicePage: {
    whatWeCover: "Áreas que cubrimos",
    howWeWorkEyebrow: "Servicios y soluciones",
    howWeWorkTitle: "Cómo podemos ayudar a su empresa",
    othersEyebrow: "Otras soluciones",
    othersTitle: "Conozca también",
  },

  partners: {
    eyebrow: "Socios",
    title: "Alianzas con las mejores empresas de tecnología del mundo",
    carouselLabel: "Carrusel de logotipos de socios",
    hint: "Arrastre para navegar por los socios",
  },

  blog: {
    eyebrow: "Consejos, novedades y recursos especializados",
    title: "Noticias y contenido técnico",
    cta: "Consulte nuestras noticias",
    readArticleOf: (title: string) => `Leer artículo: ${title}`,
    posts: {
      clickhousePipeline: {
        title: "Cómo crear un flujo de análisis de datos eficiente con ClickHouse",
        category: "Análisis de datos",
        date: "3 de sep. de 2025",
        readingTime: "4 min de lectura",
        excerpt:
          "Los proyectos de análisis de datos llegaron al centro de la toma de decisiones. Miles, quizás millones de registros siendo procesados y...",
      },
      clickhouseCluster: {
        title: "5 principales problemas al gestionar un clúster ClickHouse",
        category: "Bases de Datos",
        date: "3 de sep. de 2025",
        readingTime: "6 min de lectura",
        excerpt:
          "ClickHouse se destaca como una opción robusta para el análisis de datos a gran escala. Pero cuando escalamos a entornos...",
      },
      postgresMigration: {
        title: "Conversión de base de datos a PostgreSQL: guía completa en 7 pasos",
        category: "Migración",
        date: "31 de jul. de 2025",
        readingTime: "9 min de lectura",
        excerpt:
          "Cambiar el motor de datos de un negocio no es solo apretar un botón y cruzar los dedos. Es entender riesgos, cuidados, detalles técnicos y la...",
      },
      oracleLicensing: {
        title: "Licenciamiento Oracle en Oracle Cloud: principales dudas respondidas",
        category: "Licenciamiento",
        date: "30 de jul. de 2025",
        readingTime: "7 min de lectura",
        excerpt:
          "En los últimos años, cada vez más empresas han migrado sus operaciones a la nube en busca de flexibilidad, innovación y reducción de costos...",
      },
      oracleDevops: {
        title: "7 consejos de Oracle Cloud DevOps para automatizar despliegues",
        category: "Cloud",
        date: "30 de jul. de 2025",
        readingTime: "5 min de lectura",
        excerpt:
          "En el día a día de los equipos de tecnología, la automatización de despliegues marca la diferencia. Si antes lanzar una nueva versión llevaba semanas y exigía...",
      },
      dataLake: {
        title: "Data Lake: guía completa para entender, usar y comparar sistemas",
        category: "Datos",
        date: "29 de jul. de 2025",
        readingTime: "9 min de lectura",
        excerpt:
          "Las soluciones para lidiar con la explosión de datos nunca fueron tan discutidas. Empresas de todos los tamaños, incluso aquellas que buscan...",
      },
    },
  },

  cta: {
    title: "¿Está listo para convertirse en un cliente de DATACOSMOS?",
    description: "¡Póngase en contacto y descubra cómo podemos ayudar!",
  },

  footer: {
    tagline: "Impulsamos empresas mediante el mejor y más eficiente uso de datos, análisis y tecnologías en la nube.",
    company: "Empresa",
    solutions: "Soluciones",
    contact: "Contacto",
    contactCta: "Hable con un especialista",
    privacy: "Política de privacidad",
    rights: "© DataCosmos — Todos los derechos reservados.",
    linkedinAria: "Datacosmos en LinkedIn",
    instagramAria: "Datacosmos en Instagram",
  },

  segments: {
    label: "Segmentos",
    title: "Atendemos a diversos segmentos",
    items: {
      retail: "Comercio minorista",
      services: "Servicios",
      industry: "Industria",
      insurance: "Seguros",
      government: "Gobierno",
      financial: "Financiero",
      technology: "Tecnología",
      logistics: "Logística",
    },
  },

  pages: {
    solucoes: {
      eyebrow: "Nuestras soluciones",
      title: "Especialistas en Gestión de Cloud y Bases de Datos",
      description:
        "Impulsamos su liderazgo en el mercado con soluciones de cloud y bases de datos personalizadas, garantizando eficiencia operativa e innovación acelerada.",
    },
    sobre: {
      eyebrow: "Quiénes somos",
      title: "Conozca Datacosmos",
      description:
        "Datacosmos tiene la misión de impulsar empresas mediante el mejor y más eficiente uso de datos, análisis y tecnologías en la nube.",
      heading: "Nuestro origen",
      paragraphOne:
        "Fundada en 2019, Datacosmos es una consultora de tecnología especializada en servicios de bases de datos e infraestructura cloud, formada por profesionales con más de 25 años de experiencia en consultoría tecnológica, con cientos de casos de éxito, proyectos en todo Brasil y reconocimiento comprobado.",
      paragraphTwo:
        "Impulsamos su liderazgo en el mercado con soluciones de cloud y bases de datos personalizadas, garantizando eficiencia operativa e innovación acelerada.",
      testimonialsEyebrow: "Quién nos recomienda",
      testimonialsTitle: "Lo que dicen nuestros clientes",
      testimonials: {
        geodis:
          "Datacosmos fue un socio fundamental para el Black Friday de 2020, con un minucioso tuning en nuestro entorno que proporcionó un gran rendimiento y disponibilidad total durante los 3 turnos del Black Friday, donde procesamos más de 50 mil artículos.",
        r2da: "DataCosmos cuenta con profesionales de altísima calificación, con conocimientos técnicos capaces de ayudar desde el día a día hasta en situaciones de gran complejidad. Destacamos la disponibilidad y atención del equipo para orientar, aclarar o incluso intervenir prontamente en cuestiones técnicas junto al cliente.",
      },
    },
    certificacoes: {
      eyebrow: "Certificaciones",
      title: "Certificaciones y números que impresionan",
      description:
        "Alianzas oficiales con los principales fabricantes de tecnología y un historial construido en entornos corporativos críticos.",
      numbers: {
        clients: { value: "+ de 40", label: "Clientes atendidos" },
        hours: { value: "+ de 16 mil", label: "Horas de trabajo" },
        servers: { value: "+ de 120", label: "Servidores monitoreados" },
        upgrades: { value: "+ de 110", label: "Actualizaciones de bases de datos" },
      },
    },
    parceiros: {
      eyebrow: "Socios",
      title: "Alianzas con las mejores empresas de tecnología del mundo",
      description:
        "Trabajamos lado a lado con los principales fabricantes de cloud y bases de datos para entregar la solución correcta para cada necesidad.",
    },
    blog: {
      eyebrow: "Noticias",
      title: "Bienvenidos a las noticias de Datacosmos",
      description:
        "Consejos, novedades y recursos especializados producidos por nuestros especialistas en cloud y bases de datos.",
    },
    contato: {
      eyebrow: "Contacto",
      title: "Póngase en contacto",
      description:
        "Contáctenos sobre cualquier asunto relacionado con nuestra empresa o servicios. Haremos todo lo posible para responderle lo antes posible.",
      formTitle: "Hable con un especialista",
      formSubtitle: "Complete los datos y uno de nuestros consultores se pondrá en contacto.",
      name: "Nombre",
      namePlaceholder: "Su nombre",
      nameRequired: "Ingrese su nombre.",
      email: "Correo electrónico",
      emailPlaceholder: "usted@empresa.com",
      emailRequired: "Ingrese un correo electrónico válido.",
      company: "Empresa",
      companyPlaceholder: "Nombre de la empresa",
      phone: "Teléfono",
      phonePlaceholder: "+55 11 90000-0000",
      message: "Mensaje",
      messagePlaceholder: "¿Cómo podemos ayudar?",
      submit: "Enviar",
      sent: "¡Gracias! Abrimos su correo con el mensaje listo para enviar.",
      mailSubject: "Contacto desde el sitio — Datacosmos",
      emailCardTitle: "Enviar un correo electrónico ahora",
      whatsappCardTitle: "Hablar por WhatsApp ahora",
      whatsappCardText: "Atención comercial",
      addressCardTitle: "Dónde estamos",
      phoneCardText: "¿Prefiere hablar por teléfono? Envíe un mensaje y le devolvemos la llamada.",
    },
  },
};
