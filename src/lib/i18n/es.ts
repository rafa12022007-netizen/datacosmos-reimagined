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
    "/licenciamento": "Licencias de software",
    "/sobre": "Quiénes somos",
    "/certificacoes": "Certificaciones",
    "/parceiros": "Socios",
    "/blog": "Blog",
    "/contato": "Contacto",
  },

  common: {
    home: "Inicio",
    talkToSpecialist: "Habla con un especialista",
    talkToConsultant: "Hablar con un consultor",
    knowSolution: "Conoce la solución",
    knowOurSolutions: "Conoce nuestras soluciones",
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
    badge: "Cloud • Database • Infrastructure",
    titleStart: "Transformamos su infraestructura tecnológica con soluciones avanzadas de",
    titleHighlight: "bases de datos",
    titleEnd: "e infraestructura cloud",
    description:
      "Cuente con un equipo de expertos en Cloud y Bases de Datos para escalar, innovar y garantizar la eficiencia operativa de su negocio.",
    specialistsIn: "Especialistas en",
    workWith: "Trabajamos con",
    pillars: {
      cloud: "Cloud",
      database: "Bases de datos",
      infrastructure: "Infraestructura",
      security: "Seguridad",
    },
    floatingOne: { label: "Entornos críticos", value: "Monitoreo continuo" },
    floatingTwo: { title: "Database Services", subtitle: "Equipo de especialistas" },
  },

  cloudSection: {
    eyebrow: "Cloud Services",
    title: "Soluciones de infraestructura Cloud a medida",
    description:
      "Soluciones de infraestructura cloud a medida para escalar, innovar y garantizar la eficiencia operativa de su negocio.",
    cta: "Conozca Cloud Services",
  },

  specialists: {
    eyebrow: "Quiénes somos",
    title: "Especialistas en infraestructura Cloud y Bases de Datos",
    description:
      "Datacosmos une conocimiento técnico profundo y experiencia en entornos corporativos para entregar infraestructura confiable, segura y preparada para crecer.",
    items: {
      team: {
        title: "Especialistas certificados",
        text: "Equipo de expertos dedicado a Cloud y Bases de Datos.",
      },
      critical: {
        title: "Entornos críticos",
        text: "Operación y soporte de entornos que no pueden detenerse.",
      },
      cloud: { title: "Cloud", text: "Infraestructura cloud a medida, escalable y eficiente." },
      database: {
        title: "Bases de datos",
        text: "Administración, rendimiento y continuidad de sus datos.",
      },
      projects: {
        title: "Proyectos personalizados",
        text: "Proyectos de TI diseñados para la realidad de su empresa.",
      },
    },
  },

  solutions: {
    eyebrow: "Nuestras soluciones",
    title: "Tecnología de punta a punta para su operación",
    description:
      "Cloud, bases de datos, proyectos de infraestructura y licenciamiento — dirigidos por un equipo de especialistas.",
  },

  services: {
    "cloud-services": {
      category: "Cloud",
      title: "Cloud Services",
      description:
        "Excelencia en cloud de IaaS, PaaS, DBaaS, Kubernetes y migración a la nube, con gestión de infraestructura robusta y monitoreo a través de dashboards exclusivos.",
      short: "Infraestructura cloud a medida para escalar, innovar y garantizar eficiencia operativa.",
      topics: ["IaaS", "PaaS", "DBaaS", "Kubernetes", "Migración a la nube", "Monitoreo"],
      intro:
        "Nuestros especialistas en Cloud garantizan una gestión de infraestructura robusta, con monitoreo a través de dashboards exclusivos para optimizar su operación — en AWS, Oracle Cloud, Google Cloud y Microsoft Azure.",
      highlights: [
        {
          title: "Infraestructura a medida",
          text: "Arquitecturas de IaaS, PaaS y DBaaS diseñadas para la realidad y el presupuesto de su negocio.",
        },
        {
          title: "Migración a la nube",
          text: "Planificación y ejecución de migraciones con foco en continuidad, seguridad y rendimiento.",
        },
        {
          title: "Monitoreo continuo",
          text: "Dashboards exclusivos y seguimiento del entorno para anticipar problemas antes del impacto.",
        },
      ],
    },
    "database-services": {
      category: "Bases de Datos",
      title: "Database Services",
      description:
        "Soporte especializado y monitoreo continuo de bases de datos, además de proyectos personalizados que garantizan máxima eficiencia y escalabilidad.",
      short: "Soporte, rendimiento y continuidad de sus bases de datos.",
      topics: ["Oracle", "SQL Server", "MySQL", "PostgreSQL", "ClickHouse", "MongoDB"],
      intro:
        "Administración, soporte y optimización de bases de datos en entornos críticos — Oracle, SQL Server, MySQL, PostgreSQL y ClickHouse — dirigidas por un equipo de especialistas.",
      highlights: [
        {
          title: "Soporte especializado",
          text: "Equipo de DBAs acompañando el día a día de la operación y actuando también en situaciones de alta complejidad.",
        },
        {
          title: "Rendimiento y tuning",
          text: "Análisis minucioso del entorno para elevar el rendimiento y la disponibilidad en los momentos más críticos.",
        },
        {
          title: "Proyectos personalizados",
          text: "Upgrades, migraciones y proyectos de bases de datos diseñados para la necesidad de cada cliente.",
        },
      ],
    },
    "projetos-de-ti": {
      category: "Infraestructura",
      title: "Proyectos de TI",
      description:
        "Proyectos innovadores de cloud y bases de datos para impulsar el rendimiento y la seguridad de su negocio.",
      short: "Proyectos de cloud y bases de datos planificados y ejecutados de punta a punta.",
      topics: [
        "Arquitectura de infraestructura",
        "Alta disponibilidad",
        "Migraciones",
        "Seguridad",
        "Rendimiento",
        "Oracle Database Appliance",
      ],
      intro:
        "Analizamos, proyectamos e implementamos soluciones personalizadas y complejas de infraestructura, cloud y bases de datos — desde el diseño de la arquitectura hasta la entrega del entorno en producción.",
      highlights: [
        {
          title: "Del diagnóstico a la entrega",
          text: "Levantamiento del escenario actual, diseño de la solución y ejecución acompañada de punta a punta.",
        },
        {
          title: "Entornos críticos",
          text: "Proyectos de alta disponibilidad y seguridad para operaciones que no pueden detenerse.",
        },
        {
          title: "Oracle Database Appliance",
          text: "Apoyo en la elección y el dimensionamiento del ODA ideal para la necesidad de su negocio.",
        },
      ],
    },
    licenciamento: {
      category: "Licenciamiento",
      title: "Licencia de base de datos",
      description:
        "El apoyo consultivo que necesita para adquirir la licencia adecuada a su necesidad, para los productos Oracle y Microsoft.",
      short: "Apoyo consultivo para adquirir la licencia adecuada a su necesidad.",
      topics: ["Oracle", "Microsoft", "Análisis de conformidad", "Licenciamiento en la nube"],
      intro:
        "Licenciamiento de bases de datos y software con apoyo consultivo: entendemos su escenario e indicamos el modelo adecuado a la necesidad real de su empresa, para productos Oracle y Microsoft.",
      highlights: [
        {
          title: "Apoyo consultivo",
          text: "Analizamos el uso actual y orientamos la decisión antes de la compra, sin licencias innecesarias.",
        },
        {
          title: "Oracle y Microsoft",
          text: "Experiencia práctica con los modelos de licenciamiento de los dos principales fabricantes.",
        },
        {
          title: "Licenciamiento en la nube",
          text: "Orientación sobre cómo se comportan las licencias en entornos cloud e híbridos.",
        },
      ],
    },
  },

  servicePage: {
    whatWeCover: "Qué atendemos",
    howWeWorkEyebrow: "Cómo trabajamos",
    howWeWorkTitle: "Lo que usted recibe con Datacosmos",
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
    eyebrow: "Consejos, novedades y materiales enriquecedores",
    title: "Contenido técnico de nuestro blog",
    cta: "Acceda a nuestro blog",
    readArticleOf: (title: string) => `Leer artículo: ${title}`,
    posts: {
      clickhousePipeline: {
        title: "Cómo montar un pipeline de analytics eficiente con ClickHouse",
        category: "Analytics",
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
        title: "7 consejos de Oracle Cloud DevOps para automatizar deployments",
        category: "Cloud",
        date: "30 de jul. de 2025",
        readingTime: "5 min de lectura",
        excerpt:
          "En la rutina de los equipos de tecnología, la automatización de deployments marca la diferencia. Si antes lanzar una nueva versión llevaba semanas y exigía...",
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
    title: "¿Su infraestructura está preparada para el próximo nivel?",
    description:
      "Hable con nuestros especialistas y descubra la mejor solución de Cloud y Bases de Datos para su empresa.",
  },

  footer: {
    tagline:
      "Consultoría de tecnología especializada en servicios de bases de datos e infraestructura cloud.",
    company: "Empresa",
    solutions: "Soluciones",
    contact: "Contacto",
    contactCta: "Habla con un especialista",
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
      title: "Conozca nuestras soluciones",
      description:
        "Cloud, bases de datos, proyectos de infraestructura y licenciamiento — dirigidos por un equipo de especialistas en entornos corporativos críticos.",
    },
    sobre: {
      eyebrow: "Quiénes somos",
      title: "Conozca Datacosmos",
      description:
        "Datacosmos tiene la misión de impulsar empresas a través del mejor y más eficiente uso de datos, análisis y la nube.",
      heading:
        "Transforme su negocio y potencie los resultados con las mejores soluciones del mercado",
      paragraphOne:
        "Fundada en 2019, Datacosmos es una consultoría de tecnología especializada en servicios de bases de datos e infraestructura cloud, formada por profesionales con más de 25 años de experiencia en consultoría de tecnología, con proyectos en todo el territorio nacional.",
      paragraphTwo:
        "Ayudamos a las organizaciones a transformarse usando datos, análisis y, por supuesto, la nube. Analizamos, proyectamos e implementamos soluciones personalizadas y complejas. Aquí su negocio estará seguro y con rendimiento.",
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
        upgrades: { value: "+ de 110", label: "Upgrades de base de datos" },
      },
    },
    parceiros: {
      eyebrow: "Socios",
      title: "Alianzas con las mejores empresas de tecnología del mundo",
      description:
        "Trabajamos lado a lado con los principales fabricantes de cloud y bases de datos para entregar la solución correcta para cada necesidad.",
    },
    blog: {
      eyebrow: "Blog",
      title: "Bienvenidos al blog de Datacosmos",
      description:
        "Consejos, novedades y materiales enriquecedores producidos por nuestros especialistas en cloud y bases de datos.",
    },
    contato: {
      eyebrow: "Contacto",
      title: "Usted tiene el problema, nosotros tenemos la solución",
      description:
        "Póngase en contacto para que le expliquemos mejor cómo podemos ayudar a su empresa a optimizar el uso de la nube y traer aún más resultados.",
      formTitle: "Habla con un especialista",
      formSubtitle: "Complete los datos y uno de nuestros consultores se pondrá en contacto.",
      name: "Nombre",
      namePlaceholder: "Su nombre",
      nameRequired: "Ingrese su nombre.",
      email: "E-mail",
      emailPlaceholder: "usted@empresa.com",
      emailRequired: "Ingrese un e-mail válido.",
      company: "Empresa",
      companyPlaceholder: "Nombre de la empresa",
      phone: "Teléfono",
      phonePlaceholder: "+55 11 90000-0000",
      message: "Mensaje",
      messagePlaceholder: "¿Cómo podemos ayudar?",
      submit: "Enviar",
      sent: "¡Gracias! Abrimos su correo con el mensaje listo para enviar.",
      mailSubject: "Contacto desde el sitio — Datacosmos",
      emailCardTitle: "Enviar un e-mail ahora",
      whatsappCardTitle: "Hablar por WhatsApp ahora",
      whatsappCardText: "Atención comercial",
      addressCardTitle: "Dónde estamos",
      phoneCardText: "¿Prefiere hablar por teléfono? Envíe un mensaje y le devolvemos la llamada.",
    },
  },
};
