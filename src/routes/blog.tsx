import { createFileRoute } from "@tanstack/react-router";
import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { BLOG_URL, blogPosts, extraPosts } from "@/lib/site-data";
import { PageHero } from "@/components/site/PageHero";
import { CTASection } from "@/components/site/CTASection";

const title = "Blog | Dicas e novidades sobre Cloud e Banco de Dados | Datacosmos";
const description =
  "Dicas, novidades e materiais ricos sobre cloud, banco de dados, ClickHouse, PostgreSQL, Oracle e infraestrutura corporativa.";

export const Route = createFileRoute("/blog")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: BlogPage,
});

function BlogPage() {
  return (
    <>
      <PageHero
        eyebrow="Blog"
        title="Bem-vindos ao blog da Datacosmos"
        description="Dicas, novidades e materiais ricos produzidos pelos nossos especialistas em cloud e banco de dados."
      />

      <section className="section-y">
        <div className="container-page">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {blogPosts.map((post, i) => (
              <motion.article
                key={post.title}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                whileHover={{ y: -6 }}
                className="group flex min-w-0 flex-col overflow-hidden rounded-3xl border border-border bg-card shadow-soft transition-colors duration-300 hover:border-primary"
              >
                <div className="aspect-[4/3] w-full overflow-hidden bg-surface">
                  <img
                    src={post.image}
                    alt={post.title}
                    loading="lazy"
                    width={800}
                    height={600}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <p className="text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-primary">
                    {post.category}
                  </p>
                  <h2 className="mt-2 text-lg font-bold leading-snug text-foreground">{post.title}</h2>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{post.excerpt}</p>
                  <p className="mt-4 text-xs text-muted-foreground">
                    {post.date} · {post.readingTime}
                  </p>
                  <a
                    href={post.href}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-auto inline-flex items-center gap-2 pt-5 text-sm font-semibold text-primary"
                  >
                    Ler artigo
                    <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
                  </a>
                </div>
              </motion.article>
            ))}
          </div>

          <div className="mt-[clamp(2rem,4vw,3rem)] grid gap-4 lg:grid-cols-3">
            {extraPosts.map((post, i) => (
              <motion.article
                key={post.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                whileHover={{ y: -4 }}
                className="group flex min-w-0 flex-col rounded-3xl border border-border bg-surface/50 p-6 transition-colors duration-300 hover:border-primary"
              >
                <p className="text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-primary">
                  {post.category}
                </p>
                <h2 className="mt-2 text-base font-bold leading-snug text-foreground">{post.title}</h2>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{post.excerpt}</p>
                <p className="mt-4 text-xs text-muted-foreground">
                  {post.date} · {post.readingTime}
                </p>
                <a
                  href={post.href}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-auto inline-flex items-center gap-2 pt-5 text-sm font-semibold text-primary"
                >
                  Ler artigo
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
                </a>
              </motion.article>
            ))}
          </div>

          <div className="mt-10 text-center">
            <a
              href={BLOG_URL}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-13 items-center justify-center gap-2 rounded-full border border-border-strong bg-background px-7 text-base font-semibold text-foreground transition-colors duration-300 hover:border-primary hover:text-primary"
            >
              Ver todos os artigos
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
