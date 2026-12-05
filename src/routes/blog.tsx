import { createFileRoute } from "@tanstack/react-router";
import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { BLOG_URL, blogPosts, extraPosts } from "@/lib/site-data";
import { useT } from "@/lib/i18n";
import { PageHero } from "@/components/site/PageHero";
import { CTASection } from "@/components/site/CTASection";

const title = "Notícias | Dicas e novidades sobre Cloud e Banco de Dados | Datacosmos";
const description =
  "Notícias, dicas e materiais ricos sobre cloud, banco de dados, ClickHouse, PostgreSQL, Oracle e infraestrutura corporativa.";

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
  const t = useT();

  return (
    <>
      <PageHero
        eyebrow={t.pages.blog.eyebrow}
        title={t.pages.blog.title}
        description={t.pages.blog.description}
      />

      <section className="section-y">
        <div className="container-page">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {blogPosts.map((post, i) => {
              const copy = t.blog.posts[post.id];
              return (
                <motion.article
                  key={post.id}
                  initial={{ opacity: 0, y: 22 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.1, margin: "0px 0px -10% 0px" }}
                  transition={{ duration: 0.5, delay: i * 0.08 }}
                  whileHover={{ y: -6 }}
                  whileTap={{ scale: 0.98 }}
                  className="group flex min-w-0 flex-col overflow-hidden rounded-3xl border border-border bg-card shadow-soft transition-colors duration-300 hover:border-primary active:border-primary"
                >
                  <div className="aspect-[4/3] w-full overflow-hidden bg-surface">
                    <img
                      src={post.image}
                      alt={copy.title}
                      loading="lazy"
                      width={800}
                      height={600}
                      className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <p className="text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-primary">
                      {copy.category}
                    </p>
                    <h2 className="mt-2 text-lg font-bold leading-snug text-foreground">{copy.title}</h2>
                    <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{copy.excerpt}</p>
                    <p className="mt-4 text-xs text-muted-foreground">
                      {copy.date} · {copy.readingTime}
                    </p>
                    <a
                      href={post.href}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-auto inline-flex items-center gap-2 pt-5 text-sm font-semibold text-primary"
                      aria-label={t.blog.readArticleOf(copy.title)}
                    >
                      {t.common.readArticle}
                      <ArrowRight
                        className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 group-active:translate-x-1"
                        aria-hidden="true"
                      />
                    </a>
                  </div>
                </motion.article>
              );
            })}
          </div>

          <div className="mt-[clamp(2rem,4vw,3rem)] grid gap-4 lg:grid-cols-3">
            {extraPosts.map((post, i) => {
              const copy = t.blog.posts[post.id];
              return (
                <motion.article
                  key={post.id}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.1, margin: "0px 0px -10% 0px" }}
                  transition={{ duration: 0.5, delay: i * 0.08 }}
                  whileHover={{ y: -4 }}
                  whileTap={{ scale: 0.98 }}
                  className="group flex min-w-0 flex-col rounded-3xl border border-border bg-surface/50 p-6 transition-colors duration-300 hover:border-primary active:border-primary"
                >
                  <p className="text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-primary">
                    {copy.category}
                  </p>
                  <h2 className="mt-2 text-base font-bold leading-snug text-foreground">{copy.title}</h2>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{copy.excerpt}</p>
                  <p className="mt-4 text-xs text-muted-foreground">
                    {copy.date} · {copy.readingTime}
                  </p>
                  <a
                    href={post.href}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-auto inline-flex items-center gap-2 pt-5 text-sm font-semibold text-primary"
                    aria-label={t.blog.readArticleOf(copy.title)}
                  >
                    {t.common.readArticle}
                    <ArrowRight
                      className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 group-active:translate-x-1"
                      aria-hidden="true"
                    />
                  </a>
                </motion.article>
              );
            })}
          </div>

          <div className="mt-10 text-center">
            <a
              href={BLOG_URL}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-13 items-center justify-center gap-2 rounded-full border border-border-strong bg-background px-7 text-base font-semibold text-foreground transition-colors duration-300 hover:border-primary active:border-primary hover:text-primary"
            >
              {t.common.seeAllArticles}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
