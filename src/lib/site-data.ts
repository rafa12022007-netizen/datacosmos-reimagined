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

/** Rotas de navegação. Os rótulos vêm do dicionário de idioma (src/lib/i18n). */
export const navLinks = [
  { to: "/solucoes" },
  { to: "/cloud-services" },
  { to: "/database-services" },
  { to: "/projetos-de-ti" },
  { to: "/licenciamento" },
  { to: "/sobre" },
  { to: "/certificacoes" },
  { to: "/parceiros" },
  { to: "/blog" },
  { to: "/contato" },
] as const;

export type NavPath = (typeof navLinks)[number]["to"];

/** Links principais visíveis no header desktop. */
export const primaryNavLinks = navLinks.slice(0, 4);

/** Links adicionais, exibidos no menu hambúrguer (mobile/tablet). */
export const secondaryNavLinks = navLinks.slice(4);

export type ServiceIcon = "cloud" | "database" | "server" | "shield";

export type ServiceId =
  | "cloud-services"
  | "database-services"
  | "projetos-de-ti"
  | "licenciamento";

/** Estrutura dos serviços. Todo o texto fica no dicionário de idioma. */
export const services = [
  { id: "cloud-services", to: "/cloud-services", icon: "cloud" },
  { id: "database-services", to: "/database-services", icon: "database" },
  { id: "projetos-de-ti", to: "/projetos-de-ti", icon: "server" },
  { id: "licenciamento", to: "/licenciamento", icon: "shield" },
] as const satisfies readonly { id: ServiceId; to: NavPath; icon: ServiceIcon }[];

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

export const segmentKeys = [
  "retail",
  "services",
  "industry",
  "insurance",
  "government",
  "financial",
  "technology",
  "logistics",
] as const;

/** Números publicados pela própria Datacosmos na página de certificações. */
export const companyNumberKeys = ["clients", "hours", "servers", "upgrades"] as const;

export const testimonials = [
  { id: "geodis", author: "Renato", company: "GEODIS" },
  { id: "r2da", author: "Rafael", company: "R2DA Tecnologia" },
] as const;

export const blogPosts = [
  {
    id: "clickhousePipeline",
    image: blog1,
    href: "https://www.datacosmos.com.br/post/como-montar-um-pipeline-de-analytics-eficiente-com-clickhouse",
  },
  {
    id: "clickhouseCluster",
    image: blog2,
    href: "https://www.datacosmos.com.br/post/5-principais-problemas-ao-gerenciar-um-cluster-clickhouse",
  },
  {
    id: "postgresMigration",
    image: blog3,
    href: "https://www.datacosmos.com.br/post/conversão-de-banco-de-dados-para-postgresql-guia-completo-em-7-passos",
  },
] as const;

export const extraPosts = [
  { id: "oracleLicensing", href: BLOG_URL },
  { id: "oracleDevops", href: BLOG_URL },
  { id: "dataLake", href: BLOG_URL },
] as const;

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
