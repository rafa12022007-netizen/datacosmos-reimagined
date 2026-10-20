/**
 * Dicionário PT-BR — idioma padrão do site.
 * Nomes de empresas, produtos e tecnologias nunca são traduzidos.
 */
export const pt = {
  htmlLang: "pt-BR",

  nav: {
    "/solucoes": "Soluções",
    "/cloud-services": "Cloud Services",
    "/database-services": "Database Services",
    "/projetos-de-ti": "Projetos de TI",
    "/licenciamento": "Licenças de software",
    "/sobre": "Quem somos",
    "/certificacoes": "Certificações",
    "/parceiros": "Parceiros",
    "/blog": "Notícias",
    "/contato": "Contato",
  },

  common: {
    home: "Início",
    talkToSpecialist: "Fale com um especialista",
    talkToConsultant: "Falar com consultor",
    knowSolution: "Conheça a solução",
    knowOurSolutions: "Conheça nossas soluções",
    seeAllSolutions: "Ver todas as soluções",
    readArticle: "Ler artigo",
    seeAllArticles: "Ver todos os artigos",
    openMenu: "Abrir menu",
    closeMenu: "Fechar menu",
    mainNav: "Navegação principal",
    mobileNav: "Navegação móvel",
    homeAria: "Datacosmos — página inicial",
    logoAlt: "Datacosmos — Database and Cloud Services",
    language: "Idioma",
    languagePt: "Português",
    languageEn: "Inglês",
    languageEs: "Espanhol",
    logoOf: (name: string) => `Logo ${name}`,
  },

  hero: {
    badge: "Cloud • Database • Infrastructure",
    titleStart: "Transformamos sua infraestrutura tecnológica com soluções avançadas de",
    titleHighlight: "banco de dados",
    titleEnd: "e infraestrutura cloud",
    description:
      "Conte com uma equipe de experts em Cloud e Banco de Dados para escalar, inovar e garantir a eficiência operacional do seu negócio.",
    specialistsIn: "Especialistas em",
    workWith: "Trabalhamos com",
    pillars: {
      cloud: "Cloud",
      database: "Banco de dados",
      infrastructure: "Infraestrutura",
      security: "Segurança",
    },
    floatingOne: { label: "Ambientes críticos", value: "Monitoramento contínuo" },
    floatingTwo: { title: "Database Services", subtitle: "Equipe de especialistas" },
  },

  cloudSection: {
    eyebrow: "Cloud Services",
    title: "Soluções de infraestrutura Cloud sob medida",
    description:
      "Soluções de infraestrutura cloud sob medida para escalar, inovar e garantir a eficiência operacional do seu negócio.",
    cta: "Conheça o Cloud Services",
  },

  specialists: {
    eyebrow: "Quem somos",
    title: "Especialistas em infraestrutura Cloud e Banco de Dados",
    description:
      "A Datacosmos une conhecimento técnico profundo e experiência em ambientes corporativos para entregar infraestrutura confiável, segura e preparada para crescer.",
    items: {
      team: {
        title: "Especialistas certificados",
        text: "Equipe de experts dedicada a Cloud e Banco de Dados.",
      },
      critical: {
        title: "Ambientes críticos",
        text: "Operação e sustentação de ambientes que não podem parar.",
      },
      cloud: { title: "Cloud", text: "Infraestrutura cloud sob medida, escalável e eficiente." },
      database: {
        title: "Banco de dados",
        text: "Administração, performance e continuidade dos seus dados.",
      },
      projects: {
        title: "Projetos personalizados",
        text: "Projetos de TI desenhados para a realidade da sua empresa.",
      },
    },
  },

  solutions: {
    eyebrow: "Nossas soluções",
    title: "Tecnologia de ponta a ponta para a sua operação",
    description:
      "Cloud, banco de dados, projetos de infraestrutura e licenciamento — conduzidos por uma equipe de especialistas.",
  },

  services: {
    "cloud-services": {
      category: "Cloud",
      title: "Cloud Services",
      description:
        "Excelência em cloud de IaaS, PaaS, DBaaS, Kubernetes e migração para a nuvem, com gestão de infraestrutura robusta e monitoramento através de dashboards exclusivos.",
      short: "Infraestrutura cloud sob medida para escalar, inovar e garantir eficiência operacional.",
      topics: ["IaaS", "PaaS", "DBaaS", "Kubernetes", "Migração para a nuvem", "Monitoramento"],
      intro:
        "Nossos especialistas em Cloud garantem uma gestão de infraestrutura robusta, com monitoramento através de dashboards exclusivos para otimizar sua operação — em AWS, Oracle Cloud, Google Cloud e Microsoft Azure.",
      highlights: [
        {
          title: "Infraestrutura sob medida",
          text: "Arquiteturas de IaaS, PaaS e DBaaS desenhadas para a realidade e o orçamento do seu negócio.",
        },
        {
          title: "Migração para a nuvem",
          text: "Planejamento e execução de migrações com foco em continuidade, segurança e performance.",
        },
        {
          title: "Monitoramento contínuo",
          text: "Dashboards exclusivos e acompanhamento do ambiente para antecipar problemas antes do impacto.",
        },
      ],
    },
    "database-services": {
      category: "Banco de Dados",
      title: "Database Services",
      description:
        "Suporte especializado e monitoramento contínuo em banco de dados, além de projetos customizados garantindo máxima eficiência e escalabilidade.",
      short: "Sustentação, performance e continuidade dos seus bancos de dados.",
      topics: ["Oracle", "SQL Server", "MySQL", "PostgreSQL", "ClickHouse", "MongoDB"],
      intro:
        "Administração, sustentação e otimização de bancos de dados em ambientes críticos — Oracle, SQL Server, MySQL, PostgreSQL e ClickHouse — conduzidas por uma equipe de especialistas.",
      highlights: [
        {
          title: "Sustentação especializada",
          text: "Time de DBAs acompanhando o dia a dia da operação e atuando também em situações de alta complexidade.",
        },
        {
          title: "Performance e tuning",
          text: "Análise minuciosa do ambiente para elevar performance e disponibilidade nos momentos mais críticos.",
        },
        {
          title: "Projetos customizados",
          text: "Upgrades, migrações e projetos de banco de dados desenhados para a necessidade de cada cliente.",
        },
      ],
    },
    "projetos-de-ti": {
      category: "Infraestrutura",
      title: "Projetos de TI",
      description:
        "Projetos inovadores de cloud e banco de dados para impulsionar a performance e a segurança do seu negócio.",
      short: "Projetos de cloud e banco de dados planejados e executados de ponta a ponta.",
      topics: [
        "Arquitetura de infraestrutura",
        "Alta disponibilidade",
        "Migrações",
        "Segurança",
        "Performance",
        "Oracle Database Appliance",
      ],
      intro:
        "Analisamos, projetamos e implementamos soluções personalizadas e complexas de infraestrutura, cloud e banco de dados — do desenho da arquitetura à entrega do ambiente em produção.",
      highlights: [
        {
          title: "Do diagnóstico à entrega",
          text: "Levantamento do cenário atual, desenho da solução e execução acompanhada de ponta a ponta.",
        },
        {
          title: "Ambientes críticos",
          text: "Projetos de alta disponibilidade e segurança para operações que não podem parar.",
        },
        {
          title: "Oracle Database Appliance",
          text: "Apoio na escolha e no dimensionamento do ODA ideal para a necessidade do seu negócio.",
        },
      ],
    },
    licenciamento: {
      category: "Licenciamento",
      title: "Licença de banco de dados",
      description:
        "O apoio consultivo que você precisa para adquirir a licença adequada à sua necessidade, para os produtos Oracle e Microsoft.",
      short: "Apoio consultivo para adquirir a licença adequada à sua necessidade.",
      topics: ["Oracle", "Microsoft", "Análise de conformidade", "Licenciamento em nuvem"],
      intro:
        "Licenciamento de banco de dados e software com apoio consultivo: entendemos o seu cenário e indicamos o modelo adequado à necessidade real da sua empresa, para produtos Oracle e Microsoft.",
      highlights: [
        {
          title: "Apoio consultivo",
          text: "Analisamos o uso atual e orientamos a decisão antes da compra, sem licenças desnecessárias.",
        },
        {
          title: "Oracle e Microsoft",
          text: "Experiência prática com os modelos de licenciamento dos dois principais fabricantes.",
        },
        {
          title: "Licenciamento em nuvem",
          text: "Orientação sobre como as licenças se comportam em ambientes cloud e híbridos.",
        },
      ],
    },
  },

  servicePage: {
    whatWeCover: "O que atendemos",
    howWeWorkEyebrow: "Como trabalhamos",
    howWeWorkTitle: "O que você recebe com a Datacosmos",
    othersEyebrow: "Outras soluções",
    othersTitle: "Conheça também",
  },

  partners: {
    eyebrow: "Parceiros",
    title: "Parceria com as melhores empresas de tecnologia do mundo",
    carouselLabel: "Carrossel de logos de parceiros",
    hint: "Arraste para navegar pelos parceiros",
  },

  blog: {
    eyebrow: "Dicas, novidades e materiais ricos",
    title: "Notícias e conteúdo técnico",
    cta: "Acesse nossas notícias",
    readArticleOf: (title: string) => `Ler artigo: ${title}`,
    posts: {
      clickhousePipeline: {
        title: "Como montar um pipeline de analytics eficiente com ClickHouse",
        category: "Analytics",
        date: "3 de set. de 2025",
        readingTime: "4 min de leitura",
        excerpt:
          "Projetos de análise de dados chegaram ao centro da tomada de decisão. Milhares, talvez milhões de registros sendo processados e...",
      },
      clickhouseCluster: {
        title: "5 principais problemas ao gerenciar um cluster ClickHouse",
        category: "Banco de Dados",
        date: "3 de set. de 2025",
        readingTime: "6 min de leitura",
        excerpt:
          "O ClickHouse se destaca como uma escolha robusta para análise de dados em larga escala. Mas, quando escalamos para ambientes...",
      },
      postgresMigration: {
        title: "Conversão de banco de dados para PostgreSQL: guia completo em 7 passos",
        category: "Migração",
        date: "31 de jul. de 2025",
        readingTime: "9 min de leitura",
        excerpt:
          "Mudar o motor de dados de um negócio não é só apertar um botão e cruzar os dedos. É entender riscos, cuidados, detalhes técnicos e a...",
      },
      oracleLicensing: {
        title: "Licenciamento Oracle na Oracle Cloud: principais dúvidas respondidas",
        category: "Licenciamento",
        date: "30 de jul. de 2025",
        readingTime: "7 min de leitura",
        excerpt:
          "Nos últimos anos, cada vez mais empresas têm migrado suas operações para a nuvem em busca de flexibilidade, inovação e redução de custos...",
      },
      oracleDevops: {
        title: "7 dicas de Oracle Cloud DevOps para automatizar deployments",
        category: "Cloud",
        date: "30 de jul. de 2025",
        readingTime: "5 min de leitura",
        excerpt:
          "Na rotina de equipes de tecnologia, a automação de deployments faz diferença. Se antes lançar uma nova versão levava semanas e exigia...",
      },
      dataLake: {
        title: "Data Lake: guia completo para entender, usar e comparar sistemas",
        category: "Dados",
        date: "29 de jul. de 2025",
        readingTime: "9 min de leitura",
        excerpt:
          "Soluções para lidar com a explosão de dados nunca foram tão discutidas. Empresas de todos os portes, inclusive aquelas que buscam...",
      },
    },
  },

  cta: {
    title: "Sua infraestrutura está preparada para o próximo nível?",
    description:
      "Converse com nossos especialistas e descubra a melhor solução de Cloud e Banco de Dados para sua empresa.",
  },

  footer: {
    tagline:
      "Consultoria de tecnologia especializada em serviços de banco de dados e infraestrutura cloud.",
    company: "Empresa",
    solutions: "Soluções",
    contact: "Contato",
    contactCta: "Fale com um especialista",
    privacy: "Política de privacidade",
    rights: "© DataCosmos — Todos os direitos reservados.",
    linkedinAria: "Datacosmos no LinkedIn",
    instagramAria: "Datacosmos no Instagram",
  },

  segments: {
    label: "Segmentos",
    title: "Atendemos a diversos segmentos",
    items: {
      retail: "Varejo",
      services: "Serviços",
      industry: "Indústria",
      insurance: "Seguros",
      government: "Governo",
      financial: "Financeiro",
      technology: "Tecnologia",
      logistics: "Logística",
    },
  },

  pages: {
    solucoes: {
      eyebrow: "Nossas soluções",
      title: "Conheça nossas soluções",
      description:
        "Cloud, banco de dados, projetos de infraestrutura e licenciamento — conduzidos por uma equipe de especialistas em ambientes corporativos críticos.",
    },
    sobre: {
      eyebrow: "Quem somos",
      title: "Conheça a Datacosmos",
      description:
        "A Datacosmos tem a missão de impulsionar empresas através do melhor e mais eficiente uso de dados, análises e nuvem.",
      heading:
        "Transforme seu negócio e alavanque os resultados com as melhores soluções do mercado",
      paragraphOne:
        "Fundada em 2019, a Datacosmos é uma consultoria de tecnologia especializada em serviços de banco de dados e infraestrutura cloud, formada por profissionais com mais de 25 anos de experiência em consultoria de tecnologia, com aplicações em todo o território nacional.",
      paragraphTwo:
        "Ajudamos organizações a se transformar usando dados, análises e, claro, a nuvem. Analisamos, projetamos e implementamos soluções personalizadas e complexas. Aqui seu negócio estará seguro e com performance.",
      testimonialsEyebrow: "Quem recomenda",
      testimonialsTitle: "O que dizem nossos clientes",
      testimonials: {
        geodis:
          "A Datacosmos foi um parceiro fundamental para a Black Friday de 2020, com um minucioso tuning em nosso ambiente que proporcionou ótima performance e disponibilidade total durante os 3 turnos de Black Friday, onde processamos mais de 50 mil itens.",
        r2da: "A DataCosmos possui profissionais de altíssima qualificação, com conhecimentos técnicos capazes de auxiliar desde o dia a dia até em situações de grande complexidade. Destacamos a disponibilidade e atenção da equipe para prontamente orientar, esclarecer ou até mesmo intervir em questões técnicas junto ao cliente.",
      },
    },
    certificacoes: {
      eyebrow: "Certificações",
      title: "Certificações e números que impressionam",
      description:
        "Parcerias oficiais com os principais fabricantes de tecnologia e um histórico construído em ambientes corporativos críticos.",
      numbers: {
        clients: { value: "+ de 40", label: "Clientes atendidos" },
        hours: { value: "+ de 16 mil", label: "Horas de trabalho" },
        servers: { value: "+ de 120", label: "Servidores monitorados" },
        upgrades: { value: "+ de 110", label: "Upgrades de banco de dados" },
      },
    },
    parceiros: {
      eyebrow: "Parceiros",
      title: "Parceria com as melhores empresas de tecnologia do mundo",
      description:
        "Trabalhamos lado a lado com os principais fabricantes de cloud e banco de dados para entregar a solução certa para cada necessidade.",
    },
    blog: {
      eyebrow: "Notícias",
      title: "Bem-vindos às notícias da Datacosmos",
      description:
        "Dicas, novidades e materiais ricos produzidos pelos nossos especialistas em cloud e banco de dados.",
    },
    contato: {
      eyebrow: "Contato",
      title: "Você tem o problema, a gente tem a solução",
      description:
        "Entre em contato para explicarmos melhor como podemos ajudar sua empresa a otimizar o uso da cloud e trazer ainda mais resultados.",
      formTitle: "Fale com um especialista",
      formSubtitle: "Preencha os dados e um dos nossos consultores entrará em contato.",
      name: "Nome",
      namePlaceholder: "Seu nome",
      nameRequired: "Informe seu nome.",
      email: "E-mail",
      emailPlaceholder: "voce@empresa.com.br",
      emailRequired: "Informe um e-mail válido.",
      company: "Empresa",
      companyPlaceholder: "Nome da empresa",
      phone: "Telefone",
      phonePlaceholder: "(11) 90000-0000",
      message: "Mensagem",
      messagePlaceholder: "Como podemos ajudar?",
      submit: "Enviar",
      sent: "Obrigado(a)! Abrimos seu e-mail com a mensagem pronta para envio.",
      mailSubject: "Contato pelo site — Datacosmos",
      emailCardTitle: "Enviar um e-mail agora",
      whatsappCardTitle: "Falar por WhatsApp agora",
      whatsappCardText: "Atendimento comercial",
      addressCardTitle: "Onde estamos",
      phoneCardText: "Prefere falar por telefone? Envie uma mensagem e retornamos a ligação.",
    },
  },
};
