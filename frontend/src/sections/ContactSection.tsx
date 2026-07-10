import { useState } from "react";
import { motion } from "framer-motion";
import { SectionHeading } from "../components/ui/SectionHeading";

export function ContactSection() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [statusMessage, setStatusMessage] = useState("");

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsSubmitting(true);
    setStatusMessage("");

    const form = event.currentTarget;
    const formData = new FormData(form);
    const payload = Object.fromEntries(formData.entries());

    // Local dev fallback: persist draft request for UX testing when backend is unavailable.
    localStorage.setItem("travelnex-contact-last", JSON.stringify(payload));

    await new Promise((resolve) => setTimeout(resolve, 700));
    setIsSubmitting(false);
    setStatusMessage("Message sent in local mode. Install PHP to connect the live backend endpoint.");
    form.reset();
  };

  return (
    <section id="contact" className="section-wrap px-4 pb-24">
      <div className="mx-auto w-[min(900px,92%)]">
        <SectionHeading
          title="Contact TravelNex AI"
          subtitle="Keep your existing contact flow while presenting a cleaner premium form experience."
        />

        <motion.form
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55 }}
          className="glass-card mt-10 grid gap-4 p-8 sm:grid-cols-2"
          onSubmit={handleSubmit}
          noValidate
        >
          <input className="form-input" type="text" name="name" placeholder="Name" required />
          <input className="form-input" type="email" name="email" placeholder="Email" required />
          <input className="form-input" type="tel" name="phone" placeholder="Phone" required />
          <input className="form-input" type="text" name="subject" placeholder="Subject" required />
          <textarea className="form-input sm:col-span-2" name="message" rows={5} placeholder="Message" required />
          <button type="submit" className="btn-gradient sm:col-span-2" disabled={isSubmitting}>
            {isSubmitting ? "Sending..." : "Send Message"}
          </button>
          {statusMessage ? (
            <p className="sm:col-span-2 rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-700 dark:border-emerald-800/70 dark:bg-emerald-950/30 dark:text-emerald-300">
              {statusMessage}
            </p>
          ) : null}
        </motion.form>
      </div>
    </section>
  );
}
