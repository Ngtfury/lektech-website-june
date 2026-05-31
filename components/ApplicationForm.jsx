"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { Send, CheckCircle2 } from "lucide-react";

const domains = ["Cyber Security", "Cloud Computing", "MERN Stack", "Data Science", "Networking"];
const tiers = ["Tier 1 — Beginner", "Tier 2 — Intermediate", "Tier 3 — Advanced"];

export default function ApplicationForm({ compact = false }) {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    domain: domains[0],
    tier: tiers[0],
    message: "",
  });
  const [sent, setSent] = useState(false);

  const update = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));
  const submit = (e) => {
    e.preventDefault();
    // Demo: no backend. Replace with real POST.
    setSent(true);
  };

  const field =
    "w-full rounded-xl bg-white/[0.04] border border-white/10 px-4 py-3 text-white placeholder:text-white/40 outline-none focus:border-brand-purple/60 focus:ring-2 focus:ring-brand-purple/30 transition";

  if (sent) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        className="glass rounded-3xl p-10 text-center"
      >
        <CheckCircle2 className="mx-auto h-12 w-12 text-brand-cyan" />
        <h4 className="mt-4 font-display text-2xl">Application received.</h4>
        <p className="mt-2 text-white/65">
          We'll reach out within 48 hours. Check your inbox, {form.name || "future builder"}.
        </p>
      </motion.div>
    );
  }

  return (
    <form
      onSubmit={submit}
      className={`glass card-border rounded-3xl p-6 md:p-8 ${compact ? "" : ""}`}
    >
      <div className="grid md:grid-cols-2 gap-4">
        <div>
          <label className="eyebrow">Name</label>
          <input required value={form.name} onChange={update("name")} placeholder="Your full name" className={`${field} mt-2`} />
        </div>
        <div>
          <label className="eyebrow">Email</label>
          <input required type="email" value={form.email} onChange={update("email")} placeholder="you@email.com" className={`${field} mt-2`} />
        </div>
        <div>
          <label className="eyebrow">Phone</label>
          <input required value={form.phone} onChange={update("phone")} placeholder="+91 00000 00000" className={`${field} mt-2`} />
        </div>
        <div>
          <label className="eyebrow">Domain</label>
          <select value={form.domain} onChange={update("domain")} className={`${field} mt-2`}>
            {domains.map((d) => <option key={d} className="bg-ink-900">{d}</option>)}
          </select>
        </div>
        <div className="md:col-span-2">
          <label className="eyebrow">Tier</label>
          <select value={form.tier} onChange={update("tier")} className={`${field} mt-2`}>
            {tiers.map((t) => <option key={t} className="bg-ink-900">{t}</option>)}
          </select>
        </div>
        <div className="md:col-span-2">
          <label className="eyebrow">Message</label>
          <textarea rows={4} value={form.message} onChange={update("message")} placeholder="Tell us what you want to build." className={`${field} mt-2 resize-none`} />
        </div>
      </div>

      <button type="submit" className="btn-primary mt-6 w-full md:w-auto justify-center">
        Apply Now <Send className="h-4 w-4" />
      </button>
      <p className="mt-3 text-xs text-white/50">By applying you agree to our terms and privacy policy.</p>
    </form>
  );
}
