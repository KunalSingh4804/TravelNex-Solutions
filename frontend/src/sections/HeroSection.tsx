import { motion } from "framer-motion";

export function HeroSection() {
  return (
    <section id="home" className="px-4 pb-16 pt-14 md:pt-20">
      <div className="mx-auto grid w-[min(1180px,92%)] items-stretch gap-8 lg:grid-cols-[1.1fr_0.9fr]">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.55 }}
          className="glass-card p-8 md:p-12"
        >
          <span className="inline-flex rounded-full bg-brand-50 px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-brand-700 dark:bg-brand-500/20 dark:text-brand-300">
            Premium Travel SaaS
          </span>
          <h1 className="mt-6 max-w-xl font-display text-4xl font-semibold leading-tight text-slate-950 dark:text-white md:text-6xl">
            TravelNex AI turns journeys into elegant, intelligent experiences.
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-600 dark:text-slate-300 md:text-lg">
            Plan adventures, compare premium packages, and launch AI-ready trip workflows with modern clarity.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a href="#packages" className="btn-gradient">
              Explore Packages
            </a>
            <a href="#ai-ready" className="btn-soft">
              View AI Sections
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.6 }}
          className="relative overflow-hidden rounded-4xl shadow-premium"
        >
          <img
            src="images/home1.jpg"
            alt="Scenic adventure mountain route"
            className="h-full min-h-[420px] w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/65 via-slate-900/10 to-transparent" />
          <div className="absolute bottom-5 left-5 right-5 flex flex-wrap gap-2">
            <span className="glass-pill">98% traveler satisfaction</span>
            <span className="glass-pill">250+ AI itinerary drafts/day</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
