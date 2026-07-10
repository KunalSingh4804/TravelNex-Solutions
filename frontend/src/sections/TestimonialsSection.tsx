import { motion } from "framer-motion";
import { testimonials } from "../data/content";
import { SectionHeading } from "../components/ui/SectionHeading";
import { GlassCard } from "../components/ui/GlassCard";

export function TestimonialsSection() {
  return (
    <section className="section-wrap px-4">
      <div className="mx-auto w-[min(1180px,92%)]">
        <SectionHeading
          title="Traveler Testimonials"
          subtitle="Existing brand trust points redesigned with polished cards and subtle animation hierarchy."
        />

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {testimonials.map((item, index) => (
            <motion.div
              key={item.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ delay: index * 0.08, duration: 0.45 }}
            >
              <GlassCard className="h-full">
                <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">"{item.quote}"</p>
                <p className="mt-5 font-display text-lg text-slate-950 dark:text-white">{item.name}</p>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
