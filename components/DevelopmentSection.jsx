"use client";
import { motion } from "framer-motion";
import SectionHeading from "@/components/ui/SectionHeading";
import { Globe, Smartphone, ArrowRight } from "lucide-react";
import { useBooking } from "@/components/booking/BookingProvider";

const services = {
  web: {
    title: "Web Development",
    eyebrow: "Service",
    description:
      "Production-grade web apps engineered with modern stacks. From marketing sites to multi-tenant SaaS — fast, accessible, secure.",
    features: [
      "Next.js / React / TypeScript",
      "Postgres / Mongo / Supabase",
      "Stripe billing & subscriptions",
      "SEO + analytics + a11y",
      "CI/CD + observability",
      "Beautiful, motion-rich UI",
    ],
    examples: ["SaaS dashboards", "E-commerce", "Portfolios", "Landing pages", "Internal tools"],
    options: [
      "Marketing site",
      "SaaS web app",
      "E-commerce store",
      "Internal tool / dashboard",
    ],
  },
  mobile: {
    title: "Mobile Development",
    eyebrow: "Service",
    description:
      "Native-feel apps for iOS and Android. Cross-platform velocity with platform-grade polish.",
    features: [
      "React Native + Expo",
      "Flutter when it fits",
      "Push, deep links, OTA updates",
      "Offline-first architecture",
      "Auth + payments + analytics",
      "Store submission support",
    ],
    examples: ["Consumer apps", "Marketplaces", "On-demand services", "Internal field apps"],
    options: [
      "Consumer iOS + Android",
      "Marketplace / two-sided app",
      "Internal enterprise app",
      "MVP / prototype",
    ],
  },
};

export default function DevelopmentSection() {
  const { openDetails, openBooking } = useBooking();

  const requestFor = (key) => {
    const s = services[key];
    openBooking({
      title: `Request a ${s.title} project`,
      subtitle: "We'll respond with scope, timeline, and a quote within 48 hours.",
      successMessage: `Project request received — ${s.title}.`,
      submitLabel: "Send Request",
      prefill: { projectType: s.title },
      fields: [
        { name: "name", label: "Full name", type: "text", required: true, placeholder: "Your full name" },
        { name: "email", label: "Email", type: "email", required: true, placeholder: "you@email.com" },
        { name: "projectType", label: "Project type", type: "select", options: s.options, required: true },
        { name: "budget", label: "Budget (optional)", type: "select", options: ["< ₹50k", "₹50k – 2L", "₹2L – 5L", "₹5L+", "Not sure yet"] },
        { name: "description", label: "Project description", type: "textarea", required: true, placeholder: "What are you building? Goals, audience, timeline.", full: true },
      ],
    });
  };

  const showService = (key) => {
    const s = services[key];
    openDetails({
      eyebrow: s.eyebrow,
      title: s.title,
      description: s.description,
      topics: s.features,
      examples: s.examples,
      ctaLabel: "Request Project",
      onCta: () => requestFor(key),
    });
  };

  return (
    <section id="development" className="section py-28 md:py-36">
      <div className="container-x">
        <SectionHeading
          eyebrow="06 — Development"
          title={<>We don't build pages. <span className="gradient-text">We ship products.</span></>}
          subtitle="Websites, web apps, mobile apps — engineered with modern stacks, beautifully designed, measurably fast."
        />

        <div className="mt-14 grid lg:grid-cols-2 gap-6">
          {/* Laptop mockup */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            whileHover={{ y: -4 }}
            onClick={() => showService("web")}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && showService("web")}
            className="cursor-pointer focus:outline-none focus:ring-2 focus:ring-brand-purple/50 relative rounded-3xl glass card-border p-8 overflow-hidden group"
          >
            <div className="absolute -top-20 -right-20 h-60 w-60 rounded-full bg-brand-blue/30 blur-3xl" />
            <div className="flex items-center gap-3 relative">
              <Globe className="h-5 w-5 text-brand-cyan" />
              <p className="eyebrow">Web Development</p>
            </div>
            <h3 className="mt-4 font-display text-3xl">Production-grade web apps.</h3>

            {/* laptop */}
            <div className="relative mt-8 mx-auto w-full max-w-lg">
              <div className="rounded-t-2xl border border-white/10 bg-ink-800 p-3 aspect-[16/10] relative overflow-hidden">
                <div className="flex gap-1.5 mb-3">
                  <span className="h-2.5 w-2.5 rounded-full bg-red-400/70" />
                  <span className="h-2.5 w-2.5 rounded-full bg-yellow-400/70" />
                  <span className="h-2.5 w-2.5 rounded-full bg-green-400/70" />
                </div>
                <div className="h-[calc(100%-20px)] rounded-xl bg-gradient-to-br from-ink-900 to-ink-950 relative overflow-hidden">
                  <img
                    src="https://images.unsplash.com/photo-1542831371-29b0f74f9713?auto=format&fit=crop&w=1200&q=70"
                    alt="Code editor"
                    loading="lazy"
                    className="absolute inset-0 h-full w-full object-cover opacity-30"
                  />
                  <div className="absolute inset-0 grid-bg opacity-60" />
                  <div className="absolute inset-0 flex flex-col gap-2 p-4">
                    <div className="h-3 w-1/3 rounded bg-white/10" />
                    <div className="h-8 w-2/3 rounded bg-gradient-to-r from-brand-blue/60 to-brand-purple/60" />
                    <div className="grid grid-cols-3 gap-2 mt-3">
                      <div className="h-14 rounded-lg bg-white/5" />
                      <div className="h-14 rounded-lg bg-white/5" />
                      <div className="h-14 rounded-lg bg-white/5" />
                    </div>
                    <div className="h-24 rounded-lg bg-white/5 mt-2" />
                  </div>
                </div>
              </div>
              <div className="h-2 bg-ink-700 rounded-b-3xl mx-[-8%]" />
            </div>

            <ul className="mt-8 grid grid-cols-2 gap-2 text-sm text-white/70">
              {["Next.js", "React", "Node.js", "Postgres", "Stripe", "Tailwind"].map((t) => (
                <li key={t} className="glass rounded-lg px-3 py-2">{t}</li>
              ))}
            </ul>
            <div className="mt-6 flex items-center gap-3">
              <button
                type="button"
                onClick={(e) => { e.stopPropagation(); requestFor("web"); }}
                className="btn-primary text-sm py-2.5"
              >
                Request Project <ArrowRight className="h-4 w-4" />
              </button>
              <span className="text-xs text-white/50">Click card for details</span>
            </div>
          </motion.div>

          {/* Phone mockup */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            whileHover={{ y: -4 }}
            onClick={() => showService("mobile")}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && showService("mobile")}
            className="cursor-pointer focus:outline-none focus:ring-2 focus:ring-brand-purple/50 relative rounded-3xl glass card-border p-8 overflow-hidden group"
          >
            <div className="absolute -top-16 -left-16 h-60 w-60 rounded-full bg-brand-purple/30 blur-3xl" />
            <div className="flex items-center gap-3 relative">
              <Smartphone className="h-5 w-5 text-brand-purple" />
              <p className="eyebrow">Mobile Development</p>
            </div>
            <h3 className="mt-4 font-display text-3xl">Native-feel apps, iOS & Android.</h3>

            <div className="mt-8 flex justify-center">
              <div className="relative w-[220px] aspect-[9/19] rounded-[2.2rem] border border-white/10 bg-ink-800 p-2 shadow-[0_30px_80px_-20px_rgba(168,85,247,0.4)]">
                <div className="h-full w-full rounded-[1.8rem] bg-gradient-to-br from-ink-900 to-ink-950 relative overflow-hidden">
                  <img
                    src="https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?auto=format&fit=crop&w=800&q=70"
                    alt="Mobile app"
                    loading="lazy"
                    className="absolute inset-0 h-full w-full object-cover opacity-25"
                  />
                  <div className="absolute inset-0 grid-bg opacity-60" />
                  <div className="relative p-4 flex flex-col gap-3">
                    <div className="h-2 w-10 rounded bg-white/10 mx-auto" />
                    <div className="h-14 w-full rounded-xl bg-gradient-to-br from-brand-purple/60 to-brand-orange/60" />
                    <div className="h-3 w-1/2 rounded bg-white/10" />
                    <div className="h-20 w-full rounded-xl bg-white/5" />
                    <div className="grid grid-cols-2 gap-2">
                      <div className="h-16 rounded-xl bg-white/5" />
                      <div className="h-16 rounded-xl bg-white/5" />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <ul className="mt-8 grid grid-cols-2 gap-2 text-sm text-white/70">
              {["React Native", "Expo", "Flutter", "Firebase", "Push", "OTA updates"].map((t) => (
                <li key={t} className="glass rounded-lg px-3 py-2">{t}</li>
              ))}
            </ul>
            <div className="mt-6 flex items-center gap-3">
              <button
                type="button"
                onClick={(e) => { e.stopPropagation(); requestFor("mobile"); }}
                className="btn-primary text-sm py-2.5"
              >
                Request Project <ArrowRight className="h-4 w-4" />
              </button>
              <span className="text-xs text-white/50">Click card for details</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
