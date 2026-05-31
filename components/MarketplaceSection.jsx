"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { ShoppingBag, ArrowRight, BadgeIndianRupee, CheckCircle2 } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import { loadRazorpay } from "@/lib/loadRazorpay";
import { useBooking } from "@/components/booking/BookingProvider";

const items = [
  {
    id: "kit-mern",
    title: "MERN Starter Kit",
    desc: "Production-grade Next.js + Express + Mongo template with auth, payments, and CI.",
    price: 1499,
    tag: "Template",
    color: "from-brand-purple to-brand-pink",
  },
  {
    id: "kit-cloud",
    title: "Cloud DevOps Kit",
    desc: "Terraform + GitHub Actions + Docker + K8s starter, opinionated and battle-tested.",
    price: 1999,
    tag: "Template",
    color: "from-brand-cyan to-brand-purple",
  },
  {
    id: "proj-ml",
    title: "ML Capstone Bundle",
    desc: "3 ready-to-customize ML projects with notebooks, datasets, and deploy guides.",
    price: 2499,
    tag: "Project",
    color: "from-brand-orange to-brand-pink",
  },
  {
    id: "kit-cyber",
    title: "Cyber Lab Pack",
    desc: "Hands-on labs covering OWASP Top 10, network forensics, and incident response.",
    price: 1799,
    tag: "Lab",
    color: "from-red-400 to-brand-orange",
  },
  {
    id: "proj-mobile",
    title: "Mobile App Boilerplate",
    desc: "React Native + Expo with auth, push, in-app purchase, and offline-first patterns.",
    price: 1899,
    tag: "Template",
    color: "from-brand-blue to-brand-cyan",
  },
  {
    id: "proj-ds",
    title: "Data Storytelling Pack",
    desc: "Dashboards, KPI templates, and report storytelling examples for analysts.",
    price: 1299,
    tag: "Project",
    color: "from-brand-pink to-brand-purple",
  },
];

export default function MarketplaceSection() {
  const [busy, setBusy] = useState(null);
  const [done, setDone] = useState(null);
  const { showToast } = useBooking();

  const buy = async (item) => {
    try {
      setBusy(item.id);
      const r = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ item, customer: {} }),
      });
      const data = await r.json();
      if (!data?.ok) throw new Error("Order failed");

      const publicKey = process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID;

      // DEMO mode (no Razorpay keys): simulate success
      if (data.demo || !publicKey) {
        await new Promise((res) => setTimeout(res, 700));
        setBusy(null);
        setDone(item.id);
        showToast(`Demo purchase complete — ${item.title}`);
        setTimeout(() => setDone(null), 3000);
        return;
      }

      // Real Razorpay flow
      const ok = await loadRazorpay();
      if (!ok) throw new Error("Razorpay failed to load");

      const rzp = new window.Razorpay({
        key: publicKey,
        amount: data.order.amount,
        currency: data.order.currency,
        order_id: data.order.id,
        name: "LekTech",
        description: item.title,
        theme: { color: "#a855f7" },
        handler: () => {
          setBusy(null);
          setDone(item.id);
          showToast(`Payment received — ${item.title}`);
          setTimeout(() => setDone(null), 3000);
        },
        modal: { ondismiss: () => setBusy(null) },
      });
      rzp.open();
    } catch (e) {
      console.error(e);
      setBusy(null);
      showToast("Checkout failed. Please try again.");
    }
  };

  return (
    <section id="marketplace" className="section py-28 md:py-36">
      <div className="container-x">
        <SectionHeading
          eyebrow="Marketplace"
          title={<>Skip the boilerplate. <span className="gradient-text">Ship today.</span></>}
          subtitle="Curated starter kits, projects, and labs — instantly purchasable. Click buy, get the repo + docs."
        />

        <div className="mt-12 grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {items.map((it, i) => (
            <motion.div
              key={it.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ delay: i * 0.05 }}
              whileHover={{ y: -4 }}
              className="relative rounded-3xl glass card-border p-6 overflow-hidden group"
            >
              <div className={`absolute -top-16 -right-16 h-44 w-44 rounded-full bg-gradient-to-br ${it.color} opacity-20 blur-3xl group-hover:opacity-40 transition`} />
              <div className="flex items-center justify-between">
                <div className={`h-11 w-11 rounded-xl bg-gradient-to-br ${it.color} flex items-center justify-center`}>
                  <ShoppingBag className="h-5 w-5 text-white" />
                </div>
                <span className="eyebrow">{it.tag}</span>
              </div>
              <h3 className="mt-5 font-display text-xl font-semibold">{it.title}</h3>
              <p className="mt-1 text-white/60 text-sm">{it.desc}</p>

              <div className="mt-6 flex items-center justify-between">
                <div className="flex items-baseline gap-1">
                  <BadgeIndianRupee className="h-4 w-4 text-white/60" />
                  <span className="font-display text-2xl font-semibold">{it.price.toLocaleString("en-IN")}</span>
                </div>
                <button
                  onClick={() => buy(it)}
                  disabled={busy === it.id}
                  className="rounded-full px-4 py-2 text-sm bg-gradient-to-r from-brand-blue via-brand-purple to-brand-orange text-white shadow-[0_0_30px_-10px_rgba(168,85,247,0.6)] hover:shadow-[0_0_50px_-5px_rgba(168,85,247,0.9)] transition disabled:opacity-60 inline-flex items-center gap-1.5"
                >
                  {done === it.id ? (
                    <>
                      <CheckCircle2 className="h-4 w-4" /> Purchased
                    </>
                  ) : busy === it.id ? (
                    "Processing..."
                  ) : (
                    <>
                      Buy <ArrowRight className="h-4 w-4" />
                    </>
                  )}
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
