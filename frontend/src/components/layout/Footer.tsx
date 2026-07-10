export function Footer() {
  return (
    <footer className="mt-24 border-t border-white/30 bg-slate-950 px-4 py-14 text-slate-200 dark:border-white/10">
      <div className="mx-auto grid w-[min(1180px,92%)] gap-6 md:grid-cols-4">
        <div>
          <h3 className="font-display text-2xl text-white">TravelNex AI</h3>
          <p className="mt-3 text-sm leading-relaxed text-slate-300">
            Premium travel SaaS crafted for intelligent planning, curated packages, and AI-powered growth.
          </p>
        </div>
        <div>
          <h4 className="text-sm font-semibold uppercase tracking-[0.12em] text-slate-400">Product</h4>
          <ul className="mt-3 space-y-2 text-sm">
            <li>AI Planner</li>
            <li>Adventure Explorer</li>
            <li>Smart Package Grid</li>
          </ul>
        </div>
        <div>
          <h4 className="text-sm font-semibold uppercase tracking-[0.12em] text-slate-400">Company</h4>
          <ul className="mt-3 space-y-2 text-sm">
            <li>About</li>
            <li>Careers</li>
            <li>Contact</li>
          </ul>
        </div>
        <div>
          <h4 className="text-sm font-semibold uppercase tracking-[0.12em] text-slate-400">Contact</h4>
          <ul className="mt-3 space-y-2 text-sm">
            <li>+91 9318324804</li>
            <li>kunalsingh839469@gmail.com</li>
            <li>Greater Noida, India</li>
          </ul>
        </div>
      </div>
      <p className="mx-auto mt-10 w-[min(1180px,92%)] border-t border-white/10 pt-6 text-center text-xs text-slate-400">
        TravelNex AI. All rights reserved.
      </p>
    </footer>
  );
}
