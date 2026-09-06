import type { ReactNode } from "react";
import { motion } from "motion/react";
import { Eyebrow } from "./Primitives";

export function PageHero({
  eyebrow,
  title,
  description,
  children,
}: {
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <section className="relative overflow-hidden border-b border-border pb-[clamp(2.5rem,5vw,4rem)] pt-28 md:pt-36">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="grid-tech absolute inset-0 opacity-50 [mask-image:radial-gradient(75%_65%_at_50%_0%,black,transparent)]" />
        <div className="absolute -right-24 -top-24 h-[24rem] w-[24rem] rounded-full bg-surface blur-3xl" />
      </div>
      <div className="container-page">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="max-w-3xl"
        >
          <Eyebrow>{eyebrow}</Eyebrow>
          <h1 className="heading-hero mt-5 text-foreground">{title}</h1>
          {description ? (
            <p className="body-lead mt-5 max-w-2xl text-muted-foreground">{description}</p>
          ) : null}
          {children ? <div className="mt-8 flex flex-col gap-3 sm:flex-row">{children}</div> : null}
        </motion.div>
      </div>
    </section>
  );
}
