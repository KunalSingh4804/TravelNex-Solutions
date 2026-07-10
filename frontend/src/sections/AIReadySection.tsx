import { motion } from "framer-motion";
import { Sparkles, Bot, ShieldCheck, LayoutDashboard } from "lucide-react";
import { SectionHeading } from "../components/ui/SectionHeading";
import { GlassCard } from "../components/ui/GlassCard";

const aiBlocks = [
  {
    icon: Bot,
    title: "AI Trip Planner Blocks",
    description: "Drop-in sections for itinerary generation and contextual recommendations.",
  },
  {
    icon: LayoutDashboard,
    title: "Dashboard-Ready Cards",
    description: "Pre-designed widgets for saved trips, upcoming plans, and intelligent insights.",
  },
  {
    icon: ShieldCheck,
    title: "API Integration Surface",
    description: "Frontend architecture prepared for Gemini and future AI provider orchestration.",
  },
];

export function AIReadySection() {
  return (
    <section id="ai-ready" className="section-wrap px-4">
      <div className="mx-auto w-[min(1180px,92%)]">
        <SectionHeading
          title="AI-Ready Frontend Architecture"
          subtitle="Built with reusable React components, motion primitives, and scalable section modules for rapid AI integration."
        />

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {aiBlocks.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ delay: index * 0.08, duration: 0.45 }}
            >
              <GlassCard className="h-full">
                <item.icon className="h-8 w-8 text-brand-600 dark:text-brand-300" />
                <h3 className="mt-4 font-display text-2xl text-slate-950 dark:text-white">{item.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">{item.description}</p>
              </GlassCard>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="mt-8 rounded-3xl border border-white/40 bg-white/70 p-6 shadow-soft backdrop-blur-xl dark:border-white/10 dark:bg-slate-900/65"
        >
          <p className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-300">
            <Sparkles className="h-4 w-4 text-brand-500" />
            AI-ready note: UI placeholders, card zones, and section hooks are production-ready for Gemini API-backed responses.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
