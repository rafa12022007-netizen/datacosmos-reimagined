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
    "/licenciamento": "Licenciamento de Software",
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
    titleStart: "Especialistas em Gestão de",
    titleHighlight: "Cloud",
    titleEnd: "e banco de dados",
    description:
      "Impulsionamos sua liderança no mercado com soluções de cloud e banco de dados customizadas, garantindo eficiência operacional e inovação acelerada.",
    specialistsIn: "Conheça nossas soluções",
    workWith: "Com apoio das maiores empresas de tecnologia do mundo",
    pillars: {
      cloud: "Cloud Services",
      database: "Database Services",
      infrastructure: "Projetos de TI",
      security: "Licença de Software",
    },
    floatingOne: { label: "Gestão de Cloud", value: "Eficiência e redução de custos" },
    floatingTwo: { title: "Database Services", subtitle: "Gestão completa do seu banco de dados" },
  },

  cloudSection: {
    eyebrow: "Cloud Services",
    title: "Alavanque resultados com as soluções líderes de mercado em Cloud e Banco de dados",
    description:
      "Impulsionamos sua liderança no mercado com soluções de cloud e banco de dados customizadas, garantindo eficiência operacional e inovação acelerada.",
    cta: "Saiba mais",
  },

  specialists: {
    eyebrow: "Conheça a Datacosmos",
    title: "Sua nova parceira de tecnologia",
    description:
      "Fundada em 2019, a Datacosmos é uma consultoria de tecnologia especializada em serviços de banco de dados e infraestrutura cloud, com aplicações em todo o território nacional.",
    items: {
      team: {
        title: "Nossa missão",
        text: "Impulsionar empresas através do melhor e mais eficiente uso de dados, análises e nuvens.",
      },
      critical: {
        title: "Nossa origem",
        text: "Profissionais com mais de 25 anos de experiência em consultoria de tecnologia.",
      },
      cloud: {
        title: "Gestão de Infraestrutura Cloud",
        text: "Soluções sob medida para maximizar a eficiência e reduzir custos.",
      },
      database: {
        title: "Gestão completa de banco de dados",
        text: "Administração para uma infraestrutura segura, eficiente e alinhada ao seu negócio.",
      },
      projects: {
        title: "Tecnologia em valor real",
        text: "Projetos de TI para impulsionar a inovação e otimizar operações.",
      },
    },
  },

  solutions: {
    eyebrow: "Serviços",
    title: "Soluções em Cloud e Banco de Dados",
    description:
      "Soluções customizadas para garantir eficiência operacional e inovação acelerada.",
  },

  services: {
    "cloud-services": {
      category: "Cloud",
      title: "Cloud Services",
      description:
        "Gestão de Infraestrutura Cloud: soluções sob medida para maximizar a eficiência e reduzir custos.",
      short: "Elevando sua infraestrutura para Cloud com excelência e inovação.",
      topics: ["IaaS", "PaaS", "DBaaS", "Kubernetes", "Migração para Cloud", "Monitoramento"],
      intro:
        "Na Datacosmos, entendemos que a nuvem é mais do que uma tecnologia — é uma revolução. Com nossos serviços e soluções em cloud, você consegue transformar, inovar e escalar seu negócio.",
      highlights: [
        {
          title: "Gestão Completa de Infraestrutura",
          text: "Deixe a gestão contínua da sua infraestrutura cloud conosco. Garantimos performance, segurança e otimização de custos 24/7 para IaaS, PaaS e DBaaS.",
        },
        {
          title: "Monitoramento com Dashboard Exclusivo",
          text: "Acesse informações em tempo real com nosso dashboard exclusivo. Monitore performance, utilização de recursos e segurança da sua infraestrutura para decisões embasadas.",
        },
        {
          title: "Suporte e Manutenção",
          text: "Nosso suporte proativo e a manutenção preventiva garantem máxima disponibilidade e performance dos seus serviços cloud, ajudando a resolver problemas antes que afetem seu negócio.",
        },
        {
          title: "Migração para Cloud",
          text: "Simplifique sua migração para a nuvem. Nossa abordagem personalizada garante uma transição suave e eficiente, da avaliação inicial à execução.",
        },
        {
          title: "Soluções Kubernetes",
          text: "Desbloqueie o potencial da orquestração de contêineres. Nossas soluções Kubernetes facilitam a implantação, o dimensionamento e a gestão de aplicações, promovendo agilidade e inovação.",
        },
        {
          title: "Consultoria em Estratégia Cloud",
          text: "Defina a estratégia cloud ideal para seu negócio. Oferecemos consultoria especializada para identificar as melhores práticas e arquiteturas para alcançar seus objetivos.",
        },
      ],
    },
    "database-services": {
      category: "Banco de Dados",
      title: "Database Services",
      description: "Gestão completa na administração do seu banco de dados.",
      short: "Potencialize seus dados com soluções avançadas e personalizadas.",
      topics: ["Oracle", "SQL Server", "MySQL", "PostgreSQL", "ClickHouse", "MongoDB"],
      intro:
        "Na Datacosmos, reconhecemos o valor crítico dos dados na era digital. Nossos serviços de banco de dados são projetados para garantir que sua infraestrutura de dados seja segura, eficiente e perfeitamente alinhada com as necessidades do seu negócio, da otimização de desempenho à garantia de alta disponibilidade.",
      highlights: [
        {
          title: "Monitoramento e Suporte Contínuo de Banco de Dados",
          text: "Monitoramento proativo e suporte dedicado para assegurar operações ininterruptas e otimizar o desempenho do seu banco de dados.",
        },
        {
          title: "Estratégias de Otimização de Banco de Dados",
          text: "Serviços especializados para aumentar a eficiência operacional, reduzir custos e melhorar a resposta do banco de dados.",
        },
        {
          title: "Consultoria e Gestão de Banco de Dados",
          text: "Consultoria estratégica para alavancar tecnologias de banco de dados, adequando-as às necessidades e objetivos específicos do seu negócio.",
        },
        {
          title: "Desenvolvimento e Implementação de Projetos de Banco de Dados",
          text: "Criação de soluções de banco de dados personalizadas, desde a concepção até a implementação, para atender demandas específicas.",
        },
        {
          title: "Escalabilidade de Banco de Dados para Alto Volume de Dados",
          text: "Estratégias robustas para proteger seus dados contra qualquer eventualidade, assegurando continuidade dos negócios e minimizando riscos.",
        },
        {
          title: "Migração de Banco de Dados",
          text: "Assistência especializada na migração de bancos de dados, garantindo transições suaves, seguras e sem perda de dados.",
        },
      ],
    },
    "projetos-de-ti": {
      category: "Infraestrutura",
      title: "Projetos de TI",
      description: "Os mais completos e complexos projetos de cloud e banco de dados.",
      short: "Transformando tecnologia em valor real para seu negócio.",
      topics: [
        "Diagnóstico de Banco de Dados",
        "Diagnóstico de Infraestrutura Cloud",
        "Revisão de Ambientes de TI",
        "Oracle Golden Gate",
        "Oracle SOA Suite",
        "DevOps e SRE",
      ],
      intro:
        "Na Datacosmos, acreditamos que os projetos de TI devem impulsionar a inovação e otimizar operações, transformando a tecnologia em valor real para o seu negócio. Nossa abordagem abrangente, desde diagnósticos precisos até a implementação de soluções avançadas, garante que sua infraestrutura e aplicações estejam alinhadas com os objetivos estratégicos do seu negócio.",
      highlights: [
        {
          title: "Diagnóstico de Banco de Dados",
          text: "Avaliações profundas para otimizar seus bancos de dados, assegurando eficiência, segurança e performance melhorada.",
        },
        {
          title: "Diagnóstico de Infraestrutura Cloud",
          text: "Análises completas da sua infraestrutura cloud para promover melhorias significativas em escalabilidade, segurança e eficiência de custos.",
        },
        {
          title: "Revisão de Ambientes de TI",
          text: "Revisão abrangente dos seus ambientes de TI para identificar vulnerabilidades, ineficiências e oportunidades de otimização, garantindo uma infraestrutura ágil e resiliente.",
        },
        {
          title: "Oracle Golden Gate",
          text: "Implementação de soluções de replicação de dados em tempo real, facilitando a integração e sincronização de dados de maneira eficiente e segura.",
        },
        {
          title: "Oracle SOA Suite",
          text: "Utilização do Oracle SOA Suite para integrar aplicações e serviços de forma ágil, promovendo uma arquitetura de TI flexível e eficaz.",
        },
        {
          title: "DevOps e SRE",
          text: "Aceleramos a entrega de software com a integração de DevOps e SRE, melhorando a colaboração, automação e resiliência. Nossas estratégias garantem desenvolvimento ágil e operações confiáveis.",
        },
      ],
    },
    licenciamento: {
      category: "Licenciamento",
      title: "Licenciamento de Software",
      description: "Estratégias inteligentes para otimizar investimentos e conformidade.",
      short: "Estratégias de licenciamento para eficiência, conformidade e economia.",
      topics: [
        "Consultoria de Licenciamento",
        "Gestão de Portfólio de Licenças",
        "Auditoria de Conformidade",
        "Ambientes Virtuais",
        "Bancos de Dados",
        "Software como Serviço (SaaS)",
      ],
      intro:
        "A Datacosmos é especialista em estratégias de licenciamento de software que garantem a conformidade, otimizam custos e apoiam o crescimento e a transformação digital do seu negócio. Oferecemos gerenciamento e consultoria de licenças para uma gama completa de produtos de software.",
      highlights: [
        {
          title: "Consultoria de Licenciamento",
          text: "Soluções de licenciamento Microsoft e Oracle, adequadas às suas necessidades empresariais e requisitos de conformidade.",
        },
        {
          title: "Gestão de Portfólio de Licenças",
          text: "Gerenciamento completo do seu portfólio de licenças para maximizar o valor dos seus investimentos em software e evitar gastos desnecessários.",
        },
        {
          title: "Auditoria de Conformidade",
          text: "Serviços de auditoria para avaliar e garantir a conformidade de suas licenças de software com os termos e condições dos fornecedores, minimizando riscos legais.",
        },
        {
          title: "Licenciamento para Ambientes Virtuais",
          text: "Estratégias de licenciamento específicas para ambientes virtuais e em nuvem, assegurando que você aproveite ao máximo as possibilidades de escalabilidade e flexibilidade.",
        },
        {
          title: "Otimização de Licenças para Banco de Dados",
          text: "Soluções de licenciamento para otimizar o uso e o custo de licenças de banco de dados, incluindo Microsoft SQL Server, Oracle Database e outros.",
        },
        {
          title: "Software como Serviço (SaaS)",
          text: "Gerenciamento e consultoria de licenças SaaS para garantir que você aproveite a flexibilidade e a eficiência de custos dos serviços baseados na nuvem.",
        },
      ],
    },
  },

  servicePage: {
    whatWeCover: "O que atendemos",
    howWeWorkEyebrow: "Serviços e soluções",
    howWeWorkTitle: "Como podemos ajudar sua empresa",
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
    title: "Está pronto para se tornar um cliente DATACOSMOS?",
    description: "Entre em contato e entenda como podemos ajudar!",
  },

  footer: {
    tagline:
      "Impulsionamos empresas através do melhor e mais eficiente uso de dados, análises e nuvens.",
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
      title: "Especialistas em Gestão de Cloud e banco de dados",
      description:
        "Impulsionamos sua liderança no mercado com soluções de cloud e banco de dados customizadas, garantindo eficiência operacional e inovação acelerada.",
    },
    sobre: {
      eyebrow: "Quem somos",
      title: "Conheça a Datacosmos",
      description:
        "A Datacosmos tem a missão de impulsionar empresas através do melhor e mais eficiente uso de dados, análises e nuvens.",
      heading: "Nossa origem",
      paragraphOne:
        "Fundada em 2019, a Datacosmos é uma consultoria de tecnologia especializada em serviços de banco de dados e infraestrutura cloud, formada por profissionais com mais de 25 anos de experiência em consultoria de tecnologia, com centenas de cases de sucesso, aplicações em todo o território nacional e reconhecimento comprovado.",
      paragraphTwo:
        "Impulsionamos sua liderança no mercado com soluções de cloud e banco de dados customizadas, garantindo eficiência operacional e inovação acelerada.",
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
      title: "Entre em contato",
      description:
        "Fale conosco sobre qualquer assunto relacionado à nossa empresa ou serviços. Faremos o possível para responder o mais rápido possível.",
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
