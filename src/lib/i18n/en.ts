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
    "/licenciamento": "Software Licensing",
    "/sobre": "About us",
    "/certificacoes": "Certifications",
    "/parceiros": "Partners",
    "/blog": "News",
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
    titleStart: "Specialists in",
    titleHighlight: "Cloud",
    titleEnd: "and Database Management",
    description:
      "We drive your market leadership with customized cloud and database solutions, ensuring operational efficiency and accelerated innovation.",
    specialistsIn: "Explore our solutions",
    workWith: "Supported by the world's largest technology companies",
    pillars: {
      cloud: "Cloud Services",
      database: "Database Services",
      infrastructure: "IT Projects",
      security: "Software Licensing",
    },
    floatingOne: { label: "Cloud Management", value: "Cost reduction" },
    floatingTwo: { title: "Database Services", subtitle: "Complete management of your database" },
  },

  cloudSection: {
    eyebrow: "Cloud Services",
    title: "Boost results with market-leading Cloud and Database solutions",
    description:
      "We drive your market leadership with customized cloud and database solutions, ensuring operational efficiency and accelerated innovation.",
    cta: "Learn more",
  },

  specialists: {
    eyebrow: "Get to know Datacosmos",
    title: "Your new technology partner",
    description:
      "Founded in 2019, Datacosmos is a technology consultancy specialized in database services and cloud infrastructure, with projects throughout Brazil.",
    items: {
      team: {
        title: "Our mission",
        text: "To empower companies through the best and most efficient use of data, analytics and cloud technologies.",
      },
      critical: {
        title: "Our origin",
        text: "Professionals with more than 25 years of experience in technology consulting.",
      },
      cloud: {
        title: "Cloud Infrastructure Management",
        text: "Tailor-made solutions to maximize efficiency and reduce costs.",
      },
      database: {
        title: "Complete database management",
        text: "Administration for a secure, efficient infrastructure aligned with your business.",
      },
      projects: {
        title: "Turning technology into real value",
        text: "IT projects to drive innovation and optimize operations.",
      },
    },
  },

  solutions: {
    eyebrow: "Services",
    title: "Cloud and Database solutions",
    description: "Customized solutions for operational efficiency and accelerated innovation.",
  },

  services: {
    "cloud-services": {
      category: "Cloud",
      title: "Cloud Services",
      description:
        "Cloud Infrastructure Management: tailor-made solutions to maximize efficiency and reduce costs.",
      short: "Elevating your infrastructure to the Cloud with excellence and innovation.",
      topics: ["IaaS", "PaaS", "DBaaS", "Kubernetes", "Cloud migration", "Monitoring"],
      intro:
        "At Datacosmos, we understand that the cloud is more than a technology — it is a revolution. With our cloud services and solutions, you can transform, innovate and scale your business.",
      highlights: [
        {
          title: "Complete Infrastructure Management",
          text: "Leave the ongoing management of your cloud infrastructure to us. We ensure performance, security, and cost optimization 24/7 for IaaS, PaaS, and DBaaS.",
        },
        {
          title: "Monitoring with Exclusive Dashboard",
          text: "Access real-time insights with our exclusive dashboard. Monitor performance, resource utilization, and security of your infrastructure for informed decisions.",
        },
        {
          title: "Support and Maintenance",
          text: "Our proactive support and preventive maintenance ensure maximum availability and performance of your cloud services, helping to resolve issues before they impact your business.",
        },
        {
          title: "Moving to Cloud",
          text: "Simplify your migration to the cloud. Our personalized approach ensures a smooth and efficient transition, covering everything from initial assessment to execution.",
        },
        {
          title: "Kubernetes Solutions",
          text: "Unlock the potential of container orchestration. Our Kubernetes solutions facilitate the deployment, scaling, and management of applications, promoting agility and innovation.",
        },
        {
          title: "Cloud Strategy Consulting",
          text: "Define the ideal cloud strategy for your business. We offer specialized consulting to identify the best practices and architectures to achieve your cloud goals.",
        },
      ],
    },
    "database-services": {
      category: "Database",
      title: "Database Services",
      description: "Comprehensive database administration and management.",
      short: "Empower your data with advanced, customized solutions.",
      topics: ["Oracle", "SQL Server", "MySQL", "PostgreSQL", "ClickHouse", "MongoDB"],
      intro:
        "At Datacosmos, we recognize the critical value of data in the digital age. Our database services are designed to ensure that your data infrastructure is secure, efficient and perfectly aligned with your business needs, from performance optimization to high availability.",
      highlights: [
        {
          title: "Continuous Database Monitoring and Support",
          text: "Proactive monitoring and dedicated support to ensure uninterrupted operations and optimize your database performance.",
        },
        {
          title: "Database Optimization Strategies",
          text: "Specialized services to increase operational efficiency, reduce costs and improve database response.",
        },
        {
          title: "Database Consulting and Management",
          text: "Strategic consulting to leverage database technologies, adapting them to your company's specific needs and objectives.",
        },
        {
          title: "Database Project Development and Implementation",
          text: "Creation of customized database solutions, from conception to implementation, to meet specific demands.",
        },
        {
          title: "Database Scalability for High Data Volumes",
          text: "Robust strategies to protect your data against any eventuality, ensuring business continuity and minimizing risks.",
        },
        {
          title: "Database Migration",
          text: "Specialized assistance in database migration, ensuring smooth, secure transitions without data loss.",
        },
      ],
    },
    "projetos-de-ti": {
      category: "Infrastructure",
      title: "IT Projects",
      description: "The most complete and complex cloud and database projects.",
      short: "Transforming technology into real value for your business.",
      topics: [
        "Database Assessment",
        "Cloud Infrastructure Assessment",
        "IT Environment Review",
        "Oracle Golden Gate",
        "Oracle SOA Suite",
        "DevOps and SRE",
      ],
      intro:
        "At Datacosmos, we believe IT projects should drive innovation and optimize operations, transforming technology into real value for your business. Our comprehensive approach, from accurate assessments to the implementation of advanced solutions, ensures that your infrastructure and applications are aligned with your strategic business objectives.",
      highlights: [
        {
          title: "Database Assessment",
          text: "In-depth assessments to optimize your databases, ensuring efficiency, security and improved performance.",
        },
        {
          title: "Cloud Infrastructure Assessment",
          text: "Complete analyses of your cloud infrastructure to promote significant improvements in scalability, security and cost efficiency.",
        },
        {
          title: "IT Environment Review",
          text: "Comprehensive review of your IT environments to identify vulnerabilities, inefficiencies and optimization opportunities, ensuring an agile and resilient infrastructure.",
        },
        {
          title: "Oracle Golden Gate",
          text: "Implementation of real-time data replication solutions, facilitating efficient and secure data integration and synchronization.",
        },
        {
          title: "Oracle SOA Suite",
          text: "Use of Oracle SOA Suite to integrate applications and services with agility, promoting a flexible and effective IT architecture.",
        },
        {
          title: "DevOps and SRE",
          text: "We accelerate software delivery by integrating DevOps and SRE, improving collaboration, automation and resilience. Our strategies ensure agile development and reliable operations.",
        },
      ],
    },
    licenciamento: {
      category: "Licensing",
      title: "Software Licensing",
      description: "Smart strategies to optimize investments and ensure compliance.",
      short: "Licensing strategies for efficiency, compliance and savings.",
      topics: [
        "Licensing Consulting",
        "License Portfolio Management",
        "Compliance Audit",
        "Virtual Environments",
        "Databases",
        "Software as a Service (SaaS)",
      ],
      intro:
        "Datacosmos specializes in software licensing strategies that ensure compliance, optimize costs and support your business growth and digital transformation. We offer license management and consulting for a complete range of software products.",
      highlights: [
        {
          title: "Licensing Consulting",
          text: "Microsoft and Oracle licensing solutions tailored to your business needs and compliance requirements.",
        },
        {
          title: "License Portfolio Management",
          text: "Complete management of your license portfolio to maximize the value of your software investments and avoid unnecessary expenses.",
        },
        {
          title: "Compliance Audit",
          text: "Audit services to assess and ensure the compliance of your software licenses with vendor terms and conditions, minimizing legal risks.",
        },
        {
          title: "Licensing for Virtual Environments",
          text: "Specific licensing strategies for virtual and cloud environments, ensuring you make the most of scalability and flexibility.",
        },
        {
          title: "Database License Optimization",
          text: "Licensing solutions to optimize the use and cost of database licenses, including Microsoft SQL Server, Oracle Database and others.",
        },
        {
          title: "Software as a Service (SaaS)",
          text: "SaaS license management and consulting to ensure you take advantage of the flexibility and cost efficiency of cloud-based services.",
        },
      ],
    },
  },

  servicePage: {
    whatWeCover: "What we cover",
    howWeWorkEyebrow: "Services and solutions",
    howWeWorkTitle: "How we can help your company",
    othersEyebrow: "Other solutions",
    othersTitle: "Explore other solutions",
  },

  partners: {
    eyebrow: "Partners",
    title: "Partnerships with the best technology companies in the world",
    carouselLabel: "Partner logo carousel",
    hint: "Drag to browse the partners",
  },

  blog: {
    eyebrow: "Tips, news and in-depth resources",
    title: "News and technical insights",
    cta: "Explore our news",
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
    title: "Are you ready to become a DATACOSMOS client?",
    description: "Get in touch and find out how we can help!",
  },

  footer: {
    tagline: "We empower companies through the best and most efficient use of data, analytics and cloud technologies.",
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
      title: "Specialists in Cloud and Database Management",
      description:
        "We drive your market leadership with customized cloud and database solutions, ensuring operational efficiency and accelerated innovation.",
    },
    sobre: {
      eyebrow: "About us",
      title: "Get to know Datacosmos",
      description:
        "Datacosmos's mission is to empower companies through the best and most efficient use of data, analytics and cloud technologies.",
      heading: "Our origin",
      paragraphOne:
        "Founded in 2019, Datacosmos is a technology consultancy specialized in database services and cloud infrastructure, formed by professionals with more than 25 years of experience in technology consulting, with hundreds of successful cases, projects throughout Brazil and proven recognition.",
      paragraphTwo:
        "We drive your market leadership with customized cloud and database solutions, ensuring operational efficiency and accelerated innovation.",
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
      eyebrow: "News",
      title: "Welcome to Datacosmos news",
      description:
        "Tips, news and in-depth resources produced by our cloud and database specialists.",
    },
    contato: {
      eyebrow: "Contact",
      title: "Contact us",
      description:
        "Contact us about anything related to our company or services. We'll do our best to get back to you as soon as possible.",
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
