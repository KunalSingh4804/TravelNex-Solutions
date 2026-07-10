import { Navbar } from "./components/layout/Navbar";
import { Footer } from "./components/layout/Footer";
import { HeroSection } from "./sections/HeroSection";
import { AdventureSection } from "./sections/AdventureSection";
import { PackageSection } from "./sections/PackageSection";
import { AIReadySection } from "./sections/AIReadySection";
import { TestimonialsSection } from "./sections/TestimonialsSection";
import { ContactSection } from "./sections/ContactSection";
import { useTheme } from "./hooks/useTheme";

function App() {
  const { dark, toggleTheme } = useTheme();

  return (
    <div className="min-h-screen bg-app-gradient text-slate-800 antialiased transition-colors dark:text-slate-100 dark:[background:radial-gradient(circle_at_8%_-8%,rgba(111,161,255,0.22)_0%,transparent_35%),radial-gradient(circle_at_90%_-8%,rgba(51,207,179,0.2)_0%,transparent_36%),linear-gradient(160deg,#0b1630_0%,#0f1f3b_100%)]">
      <Navbar dark={dark} onToggleTheme={toggleTheme} />
      <main>
        <HeroSection />
        <AdventureSection />
        <PackageSection />
        <AIReadySection />
        <TestimonialsSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}

export default App;
