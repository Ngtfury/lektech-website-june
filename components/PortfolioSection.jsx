"use client";
import { motion } from "framer-motion";
import SectionHeading from "@/components/ui/SectionHeading";
import { useBooking } from "@/components/booking/BookingProvider";
import { ArrowRight } from "lucide-react";

const cases = [
  {
    id: "fin-saas",
    title: "FinTrack — Subscription analytics SaaS",
    industry: "FinTech · SaaS",
    image: "https://images.unsplash.com/photo-1556157382-97eda2d62296?auto=format&fit=crop&w=1400&q=70",
    problem:
      "An early-stage SaaS founder couldn't see real-time MRR, churn, or user cohort trends across Stripe + analytics — too many tools, no source of truth.",
    solution:
      "Built a Next.js dashboard pulling Stripe + Postgres + Mixpanel, with custom cohort analysis, alerts, and weekly digest emails.",
    result: "47% faster decision cycles. Team stopped using 3 other tools.",
    stack: ["Next.js", "Postgres", "Stripe", "Vercel"],
  },
  {
    id: "edu-app",
    title: "Pathway — Student career app",
    industry: "EdTech · Mobile",
    image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=1400&q=70",
    problem:
      "A college needed a mobile app to guide students through internship and placement journeys, with personalization and analytics.",
    solution:
      "React Native app with role-based dashboards, push notifications, and a recommendation engine for opportunities.",
    result: "12,000+ active students in 3 months. 4.8★ rating.",
    stack: ["React Native", "Firebase", "Node.js"],
  },
  {
    id: "cyber-audit",
    title: "ShieldCheck — Continuous cyber audit",
    industry: "Cyber Security · B2B",
    image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=1400&q=70",
    problem:
      "A mid-market enterprise wanted continuous penetration-testing instead of yearly snapshots, with auditable reporting.",
    solution:
      "Designed a continuous-scanning pipeline + analyst review workflow with severity scoring, remediation playbooks, and PDF reporting.",
    result: "Reduced critical-vuln dwell time from 30 days to 4.",
    stack: ["Python", "AWS", "Postgres", "PagerDuty"],
  },
];

export default function PortfolioSection() {
  const { openDetails } = useBooking();

  const view = (c) =>
    openDetails({
      eyebrow: c.industry,
      title: c.title,
      image: c.image,
      description: c.problem,
      meta: [
        { label: "Industry", value: c.industry.split(" · ")[0] },
        { label: "Type", value: c.industry.split(" · ")[1] || "Project" },
        { label: "Outcome", value: c.result },
      ],
      topics: [`Solution: ${c.solution}`, `Result: ${c.result}`],
      examples: c.stack,
      ctaLabel: "Hire LekTech",
      onCta: () => {
        const el = document.getElementById("contact");
        el?.scrollIntoView({ behavior: "smooth" });
      },
    });

  return (
    <section id="portfolio" className="section py-28 md:py-36">
      <div className="container-x">
        <SectionHeading
          eyebrow="Portfolio"
          title={<>Selected <span className="gradient-text">case studies.</span></>}
          subtitle="Real problems. Real ships. Real outcomes — across SaaS, EdTech, FinTech, and Cyber."
        />

        <div className="mt-12 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {cases.map((c, i) => (
            <motion.button
              type="button"
              key={c.id}
              onClick={() => view(c)}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ delay: i * 0.06 }}
              whileHover={{ y: -6 }}
              className="text-left group relative rounded-3xl glass card-border overflow-hidden focus:outline-none focus:ring-2 focus:ring-brand-purple/50"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <img src={c.image} alt={c.title} loading="lazy" className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-ink-950 via-ink-950/30 to-transparent" />
              </div>
              <div className="p-5">
                <p className="eyebrow">{c.industry}</p>
                <h3 className="font-display text-lg mt-2 leading-snug">{c.title}</h3>
                <p className="mt-2 text-white/60 text-sm line-clamp-2">{c.problem}</p>
                <div className="mt-4 flex items-center justify-between text-xs text-white/55">
                  <span className="truncate">{c.stack.join(" · ")}</span>
                  <ArrowRight className="h-4 w-4 shrink-0" />
                </div>
              </div>
            </motion.button>
          ))}
        </div>
      </div>
    </section>
  );
}
