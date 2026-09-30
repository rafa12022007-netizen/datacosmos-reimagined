import { motion } from "motion/react";
import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { blogPosts } from "@/lib/site-data";
import { useT } from "@/lib/i18n";
import { SectionTitle } from "./Primitives";

export function Blog() {
  const t = useT();

  return (
    <section id="blog" className="section-y scroll-mt-24">
      <div className="container-page">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionTitle eyebrow={t.blog.eyebrow} title={t.blog.title} className="max-w-2xl" />
          <Link
            to="/blog"
            className="group inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-primary"
          >
            {t.blog.cta}
            <ArrowRight
              className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 group-active:translate-x-1"
              aria-hidden="true"
            />
          </Link>
        </div>

        <div className="mt-[clamp(2rem,4vw,3.5rem)] grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {blogPosts.map((post, i) => {
            const copy = t.blog.posts[post.id];
            return (
              <motion.article
                key={post.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1, margin: "0px 0px -10% 0px" }}
                transition={{ duration: 0.45, delay: i * 0.07 }}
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
                  <h3 className="mt-2 text-lg font-bold leading-snug text-foreground">{copy.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{copy.excerpt}</p>
                  <a
                    href={post.href}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-primary"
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
      </div>
    </section>
  );
}
