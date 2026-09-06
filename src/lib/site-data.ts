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

export const navLinks = [
  { label: "Início", href: "#inicio" },
  { label: "Soluções", href: "#solucoes" },
  { label: "Cloud Services", href: "#cloud-services" },
  { label: "Database Services", href: "#database-services" },
  { label: "Projetos de TI", href: "#projetos-de-ti" },
  { label: "Licenças", href: "#licencas" },
  { label: "Quem Somos", href: "#quem-somos" },
  { label: "Blog", href: "#blog" },
] as const;

export const services = [
  {
    id: "cloud-services",
    category: "Cloud",
    title: "Cloud Services",
    description:
      "Soluções de infraestrutura cloud sob medida para escalar, inovar e garantir a eficiência operacional do seu negócio.",
    icon: "cloud" as const,
  },
  {
    id: "database-services",
    category: "Banco de Dados",
    title: "Database Services",
    description:
      "Administração, sustentação e otimização de bancos de dados em ambientes críticos, com equipe de especialistas.",
    icon: "database" as const,
  },
  {
    id: "projetos-de-ti",
    category: "Infraestrutura",
    title: "Projetos de TI",
    description:
      "Projetos de infraestrutura e tecnologia planejados e executados de ponta a ponta pelos nossos experts.",
    icon: "server" as const,
  },
  {
    id: "licencas",
    category: "Licenciamento",
    title: "Licença de Banco de Dados",
    description:
      "Licenciamento de banco de dados e software com o melhor custo-benefício para a realidade da sua empresa.",
    icon: "shield" as const,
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

export const blogPosts = [
  {
    title: "Como montar um pipeline de analytics eficiente com ClickHouse",
    category: "Analytics",
    excerpt:
      "Boas práticas para estruturar ingestão, modelagem e consulta de dados em alta performance com ClickHouse.",
    image: blog1,
    href: BLOG_URL,
  },
  {
    title: "5 principais problemas ao gerenciar um cluster ClickHouse",
    category: "Banco de Dados",
    excerpt:
      "Os desafios mais comuns na operação de clusters ClickHouse e como os especialistas evitam cada um deles.",
    image: blog2,
    href: BLOG_URL,
  },
  {
    title: "Conversão de banco de dados para PostgreSQL: guia completo em 7 passos",
    category: "Migração",
    excerpt:
      "Um roteiro prático para planejar e executar a migração do seu banco de dados para PostgreSQL com segurança.",
    image: blog3,
    href: BLOG_URL,
  },
];
