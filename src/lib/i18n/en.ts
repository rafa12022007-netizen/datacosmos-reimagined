import type { Dict } from "./types";

/**
 * English dictionary. Company, product and technology names are never translated.
 */
export const en: Dict = {
  htmlLang: "en",

  nav: {
    "/solucoes": "Solutions",
    "/cloud-services": "Cloud Services",
    "/database-services": "Database Services",
    "/projetos-de-ti": "IT Projects",
    "/licenciamento": "Software licensing",
    "/sobre": "About us",
    "/certificacoes": "Certifications",
    "/parceiros": "Partners",
    "/blog": "Blog",
    "/contato": "Contact",
  },

  common: {
    home: "Home",
    talkToSpecialist: "Talk to a specialist",
    talkToConsultant: "Talk to a consultant",
    knowSolution: "Explore the solution",
    knowOurSolutions: "Explore our solutions",
    seeAllSolutions: "See all solutions",
    readArticle: "Read article",
    seeAllArticles: "See all articles",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    mainNav: "Main navigation",
    mobileNav: "Mobile navigation",
    homeAria: "Datacosmos — home page",
    logoAlt: "Datacosmos — Database and Cloud Services",
    language: "Language",
    languagePt: "Portuguese",
    languageEn: "English",
    languageEs: "Spanish",
    logoOf: (name: string) => `${name} logo`,
  },

  hero: {
    badge: "Cloud • Database • Infrastructure",
    titleStart: "We transform your technology infrastructure with advanced",
    titleHighlight: "database",
    titleEnd: "and cloud infrastructure solutions",
    description:
      "Count on a team of Cloud and Database experts to scale, innovate and ensure the operational efficiency of your business.",
    specialistsIn: "Specialists in",
    workWith: "We work with",
    pillars: {
      cloud: "Cloud",
      database: "Database",
      infrastructure: "Infrastructure",
      security: "Security",
    },
    floatingOne: { label: "Critical environments", value: "Continuous monitoring" },
    floatingTwo: { title: "Database Services", subtitle: "Team of specialists" },
  },

  cloudSection: {
    eyebrow: "Cloud Services",
    title: "Tailor-made cloud infrastructure solutions",
    description:
      "Cloud infrastructure solutions tailored to scale, innovate and ensure the operational efficiency of your business.",
    cta: "Explore Cloud Services",
  },

  specialists: {
    eyebrow: "About us",
    title: "Specialists in Cloud infrastructure and Databases",
    description:
      "Datacosmos combines deep technical knowledge with experience in corporate environments to deliver reliable, secure infrastructure that is ready to grow.",
    items: {
      team: {
        title: "Certified specialists",
        text: "A team of experts dedicated to Cloud and Databases.",
      },
      critical: {
        title: "Critical environments",
        text: "Operation and support for environments that cannot stop.",
      },
      cloud: { title: "Cloud", text: "Tailor-made cloud infrastructure, scalable and efficient." },
      database: {
        title: "Database",
        text: "Administration, performance and continuity for your data.",
      },
      projects: {
        title: "Custom projects",
        text: "IT projects designed for your company's reality.",
      },
    },
  },

  solutions: {
    eyebrow: "Our solutions",
    title: "End-to-end technology for your operation",
    description:
      "Cloud, databases, infrastructure projects and licensing — led by a team of specialists.",
  },

  services: {
    "cloud-services": {
      category: "Cloud",
      title: "Cloud Services",
      description:
        "Cloud excellence in IaaS, PaaS, DBaaS, Kubernetes and cloud migration, with robust infrastructure management and monitoring through exclusive dashboards.",
      short: "Tailor-made cloud infrastructure to scale, innovate and ensure operational efficiency.",
      topics: ["IaaS", "PaaS", "DBaaS", "Kubernetes", "Cloud migration", "Monitoring"],
      intro:
        "Our Cloud specialists ensure robust infrastructure management, with monitoring through exclusive dashboards to optimise your operation — on AWS, Oracle Cloud, Google Cloud and Microsoft Azure.",
      highlights: [
        {
          title: "Tailor-made infrastructure",
          text: "IaaS, PaaS and DBaaS architectures designed for your business reality and budget.",
        },
        {
          title: "Cloud migration",
          text: "Migration planning and execution focused on continuity, security and performance.",
        },
        {
          title: "Continuous monitoring",
          text: "Exclusive dashboards and environment tracking to anticipate issues before they cause impact.",
        },
      ],
    },
    "database-services": {
      category: "Database",
      title: "Database Services",
      description:
        "Specialised support and continuous database monitoring, plus custom projects that ensure maximum efficiency and scalability.",
      short: "Support, performance and continuity for your databases.",
      topics: ["Oracle", "SQL Server", "MySQL", "PostgreSQL", "ClickHouse", "MongoDB"],
      intro:
        "Administration, support and optimisation of databases in critical environments — Oracle, SQL Server, MySQL, PostgreSQL and ClickHouse — led by a team of specialists.",
      highlights: [
        {
          title: "Specialised support",
          text: "A DBA team following the daily operation and also acting in highly complex situations.",
        },
        {
          title: "Performance and tuning",
          text: "Thorough environment analysis to raise performance and availability at the most critical moments.",
        },
        {
          title: "Custom projects",
          text: "Upgrades, migrations and database projects designed for each client's needs.",
        },
      ],
    },
    "projetos-de-ti": {
      category: "Infrastructure",
      title: "IT Projects",
      description:
        "Innovative cloud and database projects to boost the performance and security of your business.",
      short: "Cloud and database projects planned and executed end to end.",
      topics: [
        "Infrastructure architecture",
        "High availability",
        "Migrations",
        "Security",
        "Performance",
        "Oracle Database Appliance",
      ],
      intro:
        "We analyse, design and implement custom, complex infrastructure, cloud and database solutions — from architecture design to delivering the environment in production.",
      highlights: [
        {
          title: "From diagnosis to delivery",
          text: "Assessment of the current scenario, solution design and execution followed end to end.",
        },
        {
          title: "Critical environments",
          text: "High availability and security projects for operations that cannot stop.",
        },
        {
          title: "Oracle Database Appliance",
          text: "Support in choosing and sizing the ideal ODA for your business needs.",
        },
      ],
    },
    licenciamento: {
      category: "Licensing",
      title: "Database licensing",
      description:
        "The consultative support you need to acquire the right licence for your needs, for Oracle and Microsoft products.",
      short: "Consultative support to acquire the licence that fits your needs.",
      topics: ["Oracle", "Microsoft", "Compliance analysis", "Cloud licensing"],
      intro:
        "Database and software licensing with consultative support: we understand your scenario and recommend the model that fits your company's real needs, for Oracle and Microsoft products.",
      highlights: [
        {
          title: "Consultative support",
          text: "We analyse current usage and guide the decision before purchase, with no unnecessary licences.",
        },
        {
          title: "Oracle and Microsoft",
          text: "Hands-on experience with the licensing models of both leading vendors.",
        },
        {
          title: "Cloud licensing",
          text: "Guidance on how licences behave in cloud and hybrid environments.",
        },
      ],
    },
  },

  servicePage: {
    whatWeCover: "What we cover",
    howWeWorkEyebrow: "How we work",
    howWeWorkTitle: "What you get with Datacosmos",
    othersEyebrow: "Other solutions",
    othersTitle: "Explore as well",
  },

  partners: {
    eyebrow: "Partners",
    title: "Partnerships with the best technology companies in the world",
    carouselLabel: "Partner logo carousel",
    hint: "Drag to browse the partners",
  },

  blog: {
    eyebrow: "Tips, news and rich materials",
    title: "Technical content from our blog",
    cta: "Visit our blog",
    readArticleOf: (title: string) => `Read article: ${title}`,
    posts: {
      clickhousePipeline: {
        title: "How to build an efficient analytics pipeline with ClickHouse",
        category: "Analytics",
        date: "Sep 3, 2025",
        readingTime: "4 min read",
        excerpt:
          "Data analysis projects have moved to the centre of decision making. Thousands, maybe millions of records being processed and...",
      },
      clickhouseCluster: {
        title: "5 main problems when managing a ClickHouse cluster",
        category: "Database",
        date: "Sep 3, 2025",
        readingTime: "6 min read",
        excerpt:
          "ClickHouse stands out as a robust choice for large-scale data analysis. But when we scale to environments...",
      },
      postgresMigration: {
        title: "Database conversion to PostgreSQL: a complete 7-step guide",
        category: "Migration",
        date: "Jul 31, 2025",
        readingTime: "9 min read",
        excerpt:
          "Changing a business's data engine is not just pressing a button and crossing your fingers. It means understanding risks, care, technical details and the...",
      },
      oracleLicensing: {
        title: "Oracle licensing on Oracle Cloud: main questions answered",
        category: "Licensing",
        date: "Jul 30, 2025",
        readingTime: "7 min read",
        excerpt:
          "In recent years, more and more companies have migrated their operations to the cloud seeking flexibility, innovation and cost reduction...",
      },
      oracleDevops: {
        title: "7 Oracle Cloud DevOps tips to automate deployments",
        category: "Cloud",
        date: "Jul 30, 2025",
        readingTime: "5 min read",
        excerpt:
          "In the routine of technology teams, deployment automation makes a difference. If releasing a new version once took weeks and required...",
      },
      dataLake: {
        title: "Data Lake: a complete guide to understand, use and compare systems",
        category: "Data",
        date: "Jul 29, 2025",
        readingTime: "9 min read",
        excerpt:
          "Solutions to handle the data explosion have never been so discussed. Companies of all sizes, including those seeking...",
      },
    },
  },

  cta: {
    title: "Is your infrastructure ready for the next level?",
    description:
      "Talk to our specialists and discover the best Cloud and Database solution for your company.",
  },

  footer: {
    tagline:
      "Technology consultancy specialised in database services and cloud infrastructure.",
    company: "Company",
    solutions: "Solutions",
    contact: "Contact",
    contactCta: "Talk to a specialist",
    privacy: "Privacy policy",
    rights: "© DataCosmos — All rights reserved.",
    linkedinAria: "Datacosmos on LinkedIn",
    instagramAria: "Datacosmos on Instagram",
  },

  segments: {
    label: "Segments",
    title: "We serve a wide range of segments",
    items: {
      retail: "Retail",
      services: "Services",
      industry: "Industry",
      insurance: "Insurance",
      government: "Government",
      financial: "Financial",
      technology: "Technology",
      logistics: "Logistics",
    },
  },

  pages: {
    solucoes: {
      eyebrow: "Our solutions",
      title: "Explore our solutions",
      description:
        "Cloud, databases, infrastructure projects and licensing — led by a team of specialists in critical corporate environments.",
    },
    sobre: {
      eyebrow: "About us",
      title: "Get to know Datacosmos",
      description:
        "Datacosmos has the mission of driving companies through the best and most efficient use of data, analytics and the cloud.",
      heading: "Transform your business and boost results with the best solutions on the market",
      paragraphOne:
        "Founded in 2019, Datacosmos is a technology consultancy specialised in database services and cloud infrastructure, formed by professionals with more than 25 years of experience in technology consulting, with projects across Brazil.",
      paragraphTwo:
        "We help organisations transform using data, analytics and, of course, the cloud. We analyse, design and implement custom, complex solutions. Here your business will be secure and performant.",
      testimonialsEyebrow: "Who recommends us",
      testimonialsTitle: "What our clients say",
      testimonials: {
        geodis:
          "Datacosmos was a key partner for Black Friday 2020, with thorough tuning of our environment that delivered great performance and full availability during the 3 Black Friday shifts, where we processed more than 50 thousand items.",
        r2da: "DataCosmos has highly qualified professionals, with technical knowledge able to help from day-to-day work to highly complex situations. We highlight the team's availability and attention to promptly guide, clarify or even step in on technical matters with the client.",
      },
    },
    certificacoes: {
      eyebrow: "Certifications",
      title: "Certifications and numbers that impress",
      description:
        "Official partnerships with leading technology vendors and a track record built in critical corporate environments.",
      numbers: {
        clients: { value: "40+", label: "Clients served" },
        hours: { value: "16,000+", label: "Hours of work" },
        servers: { value: "120+", label: "Monitored servers" },
        upgrades: { value: "110+", label: "Database upgrades" },
      },
    },
    parceiros: {
      eyebrow: "Partners",
      title: "Partnerships with the best technology companies in the world",
      description:
        "We work side by side with leading cloud and database vendors to deliver the right solution for every need.",
    },
    blog: {
      eyebrow: "Blog",
      title: "Welcome to the Datacosmos blog",
      description:
        "Tips, news and rich materials produced by our cloud and database specialists.",
    },
    contato: {
      eyebrow: "Contact",
      title: "You have the problem, we have the solution",
      description:
        "Get in touch so we can explain how we can help your company optimise cloud usage and bring even more results.",
      formTitle: "Talk to a specialist",
      formSubtitle: "Fill in your details and one of our consultants will get in touch.",
      name: "Name",
      namePlaceholder: "Your name",
      nameRequired: "Please enter your name.",
      email: "Email",
      emailPlaceholder: "you@company.com",
      emailRequired: "Please enter a valid email.",
      company: "Company",
      companyPlaceholder: "Company name",
      phone: "Phone",
      phonePlaceholder: "+55 11 90000-0000",
      message: "Message",
      messagePlaceholder: "How can we help?",
      submit: "Send",
      sent: "Thank you! We opened your email client with the message ready to send.",
      mailSubject: "Website contact — Datacosmos",
      emailCardTitle: "Send an email now",
      whatsappCardTitle: "Chat on WhatsApp now",
      whatsappCardText: "Sales support",
      addressCardTitle: "Where we are",
      phoneCardText: "Prefer a phone call? Send a message and we will call you back.",
    },
  },
};
