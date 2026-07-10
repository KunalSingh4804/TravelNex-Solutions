import { motion } from "framer-motion";
import { packageCards } from "../data/content";
import { SectionHeading } from "../components/ui/SectionHeading";
import { GlassCard } from "../components/ui/GlassCard";

export function PackageSection() {
  return (
    <section id="packages" className="section-wrap px-4">
      <div className="mx-auto w-[min(1180px,92%)]">
        <SectionHeading
          title="Popular Packages"
          subtitle="Existing TravelNex packages redesigned into a high-end SaaS card system with cleaner hierarchy."
        />

        <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {packageCards.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ delay: index * 0.05, duration: 0.5 }}
            >
              <GlassCard className="group h-full p-0">
                <div className="relative overflow-hidden rounded-3xl">
                  <img src={item.image} alt={item.title} className="h-60 w-full object-cover transition duration-500 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent" />
                </div>
                <div className="p-6">
                  <div className="mb-3 flex items-center justify-between text-xs font-semibold uppercase tracking-[0.08em] text-slate-500 dark:text-slate-400">
                    <span>{item.duration}</span>
                    <span className="rounded-full bg-brand-50 px-3 py-1 text-brand-700 dark:bg-brand-500/20 dark:text-brand-300">Featured</span>
                  </div>
                  <h3 className="font-display text-2xl text-slate-950 dark:text-white">{item.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">{item.description}</p>
                  <div className="mt-5 flex items-center justify-between">
                    <p className="text-sm font-semibold text-brand-700 dark:text-brand-300">{item.price}</p>
                    <button className="btn-soft px-4 py-2 text-xs">Explore</button>
                  </div>
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
