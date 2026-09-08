import { motion } from "motion/react";
import { Cloud, Database, Layers, ServerCog, Users } from "lucide-react";
import { Eyebrow, Reveal } from "./Primitives";

const items = [
  { icon: Users, title: "Especialistas certificados", text: "Equipe de experts dedicada a Cloud e Banco de Dados." },
  { icon: ServerCog, title: "Ambientes críticos", text: "Operação e sustentação de ambientes que não podem parar." },
  { icon: Cloud, title: "Cloud", text: "Infraestrutura cloud sob medida, escalável e eficiente." },
  { icon: Database, title: "Banco de dados", text: "Administração, performance e continuidade dos seus dados." },
  { icon: Layers, title: "Projetos personalizados", text: "Projetos de TI desenhados para a realidade da sua empresa." },
];

export function Specialists() {
  return (
    <section id="quem-somos" className="section-y scroll-mt-24">
      <div className="container-page">
        <Reveal className="max-w-3xl">
          <Eyebrow>Quem somos</Eyebrow>
          <h2 className="heading-section mt-4 text-foreground">
            Especialistas em infraestrutura Cloud e Banco de Dados
          </h2>
          <p className="body-lead mt-4 text-muted-foreground">
            A Datacosmos une conhecimento técnico profundo e experiência em ambientes corporativos para
            entregar infraestrutura confiável, segura e preparada para crescer.
          </p>
        </Reveal>

        <div className="mt-[clamp(2rem,4vw,3.5rem)] grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1, margin: "0px 0px -10% 0px" }}
              transition={{ duration: 0.45, delay: i * 0.06 }}
              whileHover={{ y: -4 }}
                whileTap={{ scale: 0.98 }}
              className="group flex min-w-0 items-start gap-4 rounded-3xl border border-border bg-card p-6 shadow-soft transition-colors duration-300 hover:border-primary active:border-primary"
            >
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-surface text-primary transition-colors duration-300 group-hover:bg-primary group-hover:text-primary-foreground group-active:bg-primary group-active:text-primary-foreground">
                <item.icon className="h-5 w-5" aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <h3 className="text-base font-bold text-foreground">{item.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{item.text}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
