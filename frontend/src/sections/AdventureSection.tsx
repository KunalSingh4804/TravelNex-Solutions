import { motion } from "framer-motion";
import { adventureCards } from "../data/content";
import { SectionHeading } from "../components/ui/SectionHeading";
import { GlassCard } from "../components/ui/GlassCard";

export function AdventureSection() {
  return (
    <section id="adventures" className="section-wrap px-4">
      <div className="mx-auto w-[min(1180px,92%)]">
        <SectionHeading
          title="Adventure Experiences"
          subtitle="Bespoke activity-first journeys with polished UI cards and elegant motion for premium discovery."
        />

        <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {adventureCards.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ delay: index * 0.08, duration: 0.45 }}
            >
              <GlassCard className="group h-full p-0">
                <div className="relative overflow-hidden rounded-3xl">
                  <img src={item.image} alt={item.title} className="h-64 w-full object-cover transition duration-500 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent" />
                </div>
                <div className="p-6">
                  <h3 className="font-display text-2xl text-slate-950 dark:text-white">{item.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">{item.description}</p>
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
