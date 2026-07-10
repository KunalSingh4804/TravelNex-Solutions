import { Menu, Moon, Sun, Sparkles } from "lucide-react";
import { motion } from "framer-motion";
import { useState } from "react";
import { navLinks } from "../../data/content";

type NavbarProps = {
  dark: boolean;
  onToggleTheme: () => void;
};

export function Navbar({ dark, onToggleTheme }: NavbarProps) {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-4 z-50">
      <motion.nav
        initial={{ opacity: 0, y: -18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="mx-auto flex w-[min(1180px,92%)] items-center gap-4 rounded-full border border-white/60 bg-white/70 px-4 py-3 shadow-soft backdrop-blur-xl dark:border-white/10 dark:bg-slate-950/70"
      >
        <a href="#home" className="flex items-center gap-2 font-display text-xl font-semibold text-slate-950 dark:text-white">
          <Sparkles className="h-5 w-5 text-brand-500" />
          TravelNex <span className="text-brand-500">AI</span>
        </a>

        <button
          onClick={() => setOpen((value) => !value)}
          className="ml-auto grid h-10 w-10 place-content-center rounded-full border border-slate-200 bg-white text-slate-700 md:hidden dark:border-white/10 dark:bg-slate-900 dark:text-slate-100"
          aria-label="Toggle menu"
        >
          <Menu className="h-5 w-5" />
        </button>

        <div className="ml-auto hidden items-center gap-1 md:flex">
          {navLinks.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="rounded-full px-4 py-2 text-sm font-semibold text-slate-600 transition hover:bg-brand-50 hover:text-brand-700 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white"
            >
              {item.label}
            </a>
          ))}
        </div>

        <button
          onClick={onToggleTheme}
          className="hidden h-10 w-10 place-content-center rounded-full border border-slate-200 bg-white text-slate-700 transition hover:-translate-y-0.5 md:grid dark:border-white/10 dark:bg-slate-900 dark:text-slate-100"
          aria-label="Toggle theme"
        >
          {dark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
        </button>
      </motion.nav>

      {open ? (
        <div className="mx-auto mt-3 w-[min(1180px,92%)] rounded-3xl border border-white/60 bg-white/85 p-4 shadow-soft backdrop-blur-xl md:hidden dark:border-white/10 dark:bg-slate-950/85">
          <div className="flex flex-col gap-2">
            {navLinks.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={() => setOpen(false)}
                className="rounded-xl px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-brand-50 dark:text-slate-100 dark:hover:bg-slate-800"
              >
                {item.label}
              </a>
            ))}
            <button
              onClick={onToggleTheme}
              className="mt-2 rounded-xl border border-slate-200 px-3 py-2 text-left text-sm font-semibold text-slate-700 dark:border-white/10 dark:text-slate-100"
            >
              {dark ? "Switch to light mode" : "Switch to dark mode"}
            </button>
          </div>
        </div>
      ) : null}
    </header>
  );
}
