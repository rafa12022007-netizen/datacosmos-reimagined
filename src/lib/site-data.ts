import microsoft from "@/assets/partners/microsoft.png";
import oracle from "@/assets/partners/oracle.png";
import skycluster from "@/assets/partners/skycluster.png";
import newrelic from "@/assets/partners/newrelic.png";
import mongodb from "@/assets/partners/mongodb.png";
import aws from "@/assets/partners/aws.png";
import mysql from "@/assets/partners/mysql.png";
import postgresql from "@/assets/partners/postgresql.png";
import redhat from "@/assets/partners/redhat.png";
import googlecloud from "@/assets/partners/googlecloud.png";
import clickhouse from "@/assets/partners/clickhouse.png";
import blog1 from "@/assets/blog1.jpg";
import blog2 from "@/assets/blog2.jpg";
import blog3 from "@/assets/blog3.jpg";

export const CONTACT_EMAIL = "comercial@datacosmos.com.br";
export const CONTACT_HREF = `mailto:${CONTACT_EMAIL}`;
export const ADDRESS = "Av. Brig. Faria Lima 2369, CJ 1102 — São Paulo — SP";
export const BLOG_URL = "https://www.datacosmos.com.br/blog";
export const WHATSAPP_HREF =
  "https://api.whatsapp.com/send?phone=5511977707877&text=Ol%C3%A1,%20Gostaria%20de%20saber%20mais%20sobre%20as%20solu%C3%A7%C3%B5es%20da%20Datacosmos.";
export const LINKEDIN_HREF = "https://www.linkedin.com/company/datacosmos-consultoria";
export const INSTAGRAM_HREF = "https://www.instagram.com/datacosmos/";
export const PRIVACY_HREF = "https://www.datacosmos.com.br/lgpd";

export const navLinks = [
  { label: "Soluções", to: "/solucoes" },
  { label: "Cloud Services", to: "/cloud-services" },
  { label: "Database Services", to: "/database-services" },
  { label: "Projetos de TI", to: "/projetos-de-ti" },
  { label: "Licenças de software", to: "/licenciamento" },
  { label: "Quem somos", to: "/sobre" },
  { label: "Certificações", to: "/certificacoes" },
  { label: "Parceiros", to: "/parceiros" },
  { label: "Blog", to: "/blog" },
  { label: "Contato", to: "/contato" },
] as const;

/** Links principais visíveis no header desktop. */
export const primaryNavLinks = navLinks.slice(0, 4);

/** Links adicionais, exibidos no menu hambúrguer (desktop e mobile). */
export const secondaryNavLinks = navLinks.slice(4);

export type ServiceIcon = "cloud" | "database" | "server" | "shield";

export const services = [
  {
    id: "cloud-services",
    to: "/cloud-services",
    category: "Cloud",
    title: "Cloud Services",
    description:
      "Excelência em cloud de IaaS, PaaS, DBaaS, Kubernetes e migração para a nuvem, com gestão de infraestrutura robusta e monitoramento através de dashboards exclusivos.",
    short: "Infraestrutura cloud sob medida para escalar, inovar e garantir eficiência operacional.",
    icon: "cloud" as ServiceIcon,
    topics: ["IaaS", "PaaS", "DBaaS", "Kubernetes", "Migração para a nuvem", "Monitoramento"],
  },
  {
    id: "database-services",
    to: "/database-services",
    category: "Banco de Dados",
    title: "Database Services",
    description:
      "Suporte especializado e monitoramento contínuo em banco de dados, além de projetos customizados garantindo máxima eficiência e escalabilidade.",
    short: "Sustentação, performance e continuidade dos seus bancos de dados.",
    icon: "database" as ServiceIcon,
    topics: ["Oracle", "SQL Server", "MySQL", "PostgreSQL", "ClickHouse", "MongoDB"],
  },
  {
    id: "projetos-de-ti",
    to: "/projetos-de-ti",
    category: "Infraestrutura",
    title: "Projetos de TI",
    description:
      "Projetos inovadores de cloud e banco de dados para impulsionar a performance e a segurança do seu negócio.",
    short: "Projetos de cloud e banco de dados planejados e executados de ponta a ponta.",
    icon: "server" as ServiceIcon,
    topics: [
      "Arquitetura de infraestrutura",
      "Alta disponibilidade",
      "Migrações",
      "Segurança",
      "Performance",
      "Oracle Database Appliance",
    ],
  },
  {
    id: "licenciamento",
    to: "/licenciamento",
    category: "Licenciamento",
    title: "Licença de banco de dados",
    description:
      "O apoio consultivo que você precisa para adquirir a licença adequada à sua necessidade, para os produtos Oracle e Microsoft.",
    short: "Apoio consultivo para adquirir a licença adequada à sua necessidade.",
    icon: "shield" as ServiceIcon,
    topics: ["Oracle", "Microsoft", "Análise de conformidade", "Licenciamento em nuvem"],
  },
];

export const cloudProviders = [
  { name: "AWS", logo: aws },
  { name: "Oracle Cloud", logo: oracle },
  { name: "Google Cloud", logo: googlecloud },
  { name: "Microsoft Azure", logo: microsoft },
];

export const partners = [
  { name: "AWS", logo: aws },
  { name: "Oracle", logo: oracle },
  { name: "Google Cloud", logo: googlecloud },
  { name: "Microsoft", logo: microsoft },
  { name: "Red Hat", logo: redhat },
  { name: "MongoDB", logo: mongodb },
  { name: "PostgreSQL", logo: postgresql },
  { name: "MySQL", logo: mysql },
  { name: "ClickHouse", logo: clickhouse },
  { name: "New Relic", logo: newrelic },
  { name: "SkyCluster", logo: skycluster },
];

export const segments = [
  "Varejo",
  "Serviços",
  "Indústria",
  "Seguros",
  "Governo",
  "Financeiro",
  "Tecnologia",
  "Logística",
];

/** Números publicados pela própria Datacosmos na página de certificações. */
export const companyNumbers = [
  { value: "+ de 40", label: "Clientes atendidos" },
  { value: "+ de 16 mil", label: "Horas de trabalho" },
  { value: "+ de 120", label: "Servidores monitorados" },
  { value: "+ de 110", label: "Upgrades de banco de dados" },
];

export const testimonials = [
  {
    quote:
      "A Datacosmos foi um parceiro fundamental para a Black Friday de 2020, com um minucioso tuning em nosso ambiente que proporcionou ótima performance e disponibilidade total durante os 3 turnos de Black Friday, onde processamos mais de 50 mil itens.",
    author: "Renato",
    company: "GEODIS",
  },
  {
    quote:
      "A DataCosmos possui profissionais de altíssima qualificação, com conhecimentos técnicos capazes de auxiliar desde o dia a dia até em situações de grande complexidade. Destacamos a disponibilidade e atenção da equipe para prontamente orientar, esclarecer ou até mesmo intervir em questões técnicas junto ao cliente.",
    author: "Rafael",
    company: "R2DA Tecnologia",
  },
];

export const blogPosts = [
  {
    title: "Como montar um pipeline de analytics eficiente com ClickHouse",
    category: "Analytics",
    date: "3 de set. de 2025",
    readingTime: "4 min de leitura",
    excerpt:
      "Projetos de análise de dados chegaram ao centro da tomada de decisão. Milhares, talvez milhões de registros sendo processados e...",
    image: blog1,
    href: "https://www.datacosmos.com.br/post/como-montar-um-pipeline-de-analytics-eficiente-com-clickhouse",
  },
  {
    title: "5 principais problemas ao gerenciar um cluster ClickHouse",
    category: "Banco de Dados",
    date: "3 de set. de 2025",
    readingTime: "6 min de leitura",
    excerpt:
      "O ClickHouse se destaca como uma escolha robusta para análise de dados em larga escala. Mas, quando escalamos para ambientes...",
    image: blog2,
    href: "https://www.datacosmos.com.br/post/5-principais-problemas-ao-gerenciar-um-cluster-clickhouse",
  },
  {
    title: "Conversão de banco de dados para PostgreSQL: guia completo em 7 passos",
    category: "Migração",
    date: "31 de jul. de 2025",
    readingTime: "9 min de leitura",
    excerpt:
      "Mudar o motor de dados de um negócio não é só apertar um botão e cruzar os dedos. É entender riscos, cuidados, detalhes técnicos e a...",
    image: blog3,
    href: "https://www.datacosmos.com.br/post/conversão-de-banco-de-dados-para-postgresql-guia-completo-em-7-passos",
  },
];

export const extraPosts = [
  {
    title: "Licenciamento Oracle na Oracle Cloud: principais dúvidas respondidas",
    category: "Licenciamento",
    date: "30 de jul. de 2025",
    readingTime: "7 min de leitura",
    excerpt:
      "Nos últimos anos, cada vez mais empresas têm migrado suas operações para a nuvem em busca de flexibilidade, inovação e redução de custos...",
    href: BLOG_URL,
  },
  {
    title: "7 dicas de Oracle Cloud DevOps para automatizar deployments",
    category: "Cloud",
    date: "30 de jul. de 2025",
    readingTime: "5 min de leitura",
    excerpt:
      "Na rotina de equipes de tecnologia, a automação de deployments faz diferença. Se antes lançar uma nova versão levava semanas e exigia...",
    href: BLOG_URL,
  },
  {
    title: "Data Lake: guia completo para entender, usar e comparar sistemas",
    category: "Dados",
    date: "29 de jul. de 2025",
    readingTime: "9 min de leitura",
    excerpt:
      "Soluções para lidar com a explosão de dados nunca foram tão discutidas. Empresas de todos os portes, inclusive aquelas que buscam...",
    href: BLOG_URL,
  },
];
